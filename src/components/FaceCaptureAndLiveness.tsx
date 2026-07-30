import { useEffect, useRef, useState } from "react";
import { useVerificationStore } from "../store/verification-store";
import AppButton from "./ui/button";

type CameraStatus = "requesting" | "ready" | "error";

interface FaceDetection {
  boundingBox: DOMRectReadOnly;
}

interface FaceDetectorInstance {
  detect: (source: HTMLVideoElement) => Promise<FaceDetection[]>;
}

type FaceDetectorConstructor = new (options?: {
  fastMode?: boolean;
  maxDetectedFaces?: number;
}) => FaceDetectorInstance;

const getCameraErrorMessage = (error: unknown) => {
  if (error instanceof DOMException) {
    if (error.name === "NotAllowedError") {
      return "Camera access was denied. Please allow camera permission and try again.";
    }

    if (error.name === "NotFoundError") {
      return "No camera was found on this device.";
    }

    if (error.name === "NotReadableError") {
      return "The camera is already being used by another application.";
    }
  }

  return "The camera could not be started. Please check your browser settings and try again.";
};

const captureVideoFrame = (video: HTMLVideoElement) =>
  new Promise<Blob | null>((resolve) => {
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const context = canvas.getContext("2d");
    context?.drawImage(video, 0, 0, canvas.width, canvas.height);
    canvas.toBlob(resolve, "image/jpeg", 0.9);
  });

const FaceCaptureAndLiveness = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [cameraStatus, setCameraStatus] = useState<CameraStatus>("requesting");
  const [cameraError, setCameraError] = useState("");
  const [retryCount, setRetryCount] = useState(0);
  const [supportsFaceDetection, setSupportsFaceDetection] = useState(
    () => "FaceDetector" in window,
  );
  const [isFacePositioned, setIsFacePositioned] = useState(false);
  const [isCapturing, setIsCapturing] = useState(false);
  const { setFaceCapture, setScreen } = useVerificationStore();

  useEffect(() => {
    let isActive = true;

    const startCamera = async () => {
      setCameraStatus("requesting");
      setCameraError("");
      setIsFacePositioned(false);

      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          audio: false,
          video: {
            facingMode: "user",
            width: { ideal: 1280 },
            height: { ideal: 720 },
          },
        });

        if (!isActive) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }

        streamRef.current = stream;

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play();
        }

        setCameraStatus("ready");
      } catch (error) {
        if (isActive) {
          setCameraError(getCameraErrorMessage(error));
          setCameraStatus("error");
        }
      }
    };

    void startCamera();

    return () => {
      isActive = false;
      streamRef.current?.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    };
  }, [retryCount]);

  useEffect(() => {
    if (cameraStatus !== "ready" || !videoRef.current) {
      return;
    }

    const FaceDetectorApi = (
      window as Window & { FaceDetector?: FaceDetectorConstructor }
    ).FaceDetector;

    if (!FaceDetectorApi) {
      return;
    }

    const detector = new FaceDetectorApi({ fastMode: true, maxDetectedFaces: 1 });
    let isDetecting = false;

    const detectionInterval = window.setInterval(async () => {
      const video = videoRef.current;

      if (!video || isDetecting || video.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) {
        return;
      }

      isDetecting = true;

      try {
        const detections = await detector.detect(video);
        const face = detections[0];

        if (!face || detections.length !== 1) {
          setIsFacePositioned(false);
          return;
        }

        const centerX = (face.boundingBox.x + face.boundingBox.width / 2) / video.videoWidth;
        const centerY = (face.boundingBox.y + face.boundingBox.height / 2) / video.videoHeight;
        const faceWidth = face.boundingBox.width / video.videoWidth;

        setIsFacePositioned(
          centerX > 0.32 &&
            centerX < 0.68 &&
            centerY > 0.3 &&
            centerY < 0.7 &&
            faceWidth > 0.2,
        );
      } catch {
        setSupportsFaceDetection(false);
        window.clearInterval(detectionInterval);
      } finally {
        isDetecting = false;
      }
    }, 350);

    return () => window.clearInterval(detectionInterval);
  }, [cameraStatus]);

  const handleCapture = async () => {
    const video = videoRef.current;

    if (!video || isCapturing) {
      return;
    }

    setIsCapturing(true);
    const capture = await captureVideoFrame(video);

    if (capture) {
      setFaceCapture(capture);
      setScreen("loading");
      return;
    }

    setCameraError("The image could not be captured. Please try again.");
    setIsCapturing(false);
  };

  const isCaptureEnabled =
    cameraStatus === "ready" && (!supportsFaceDetection || isFacePositioned);

  const statusMessage =
    cameraStatus === "requesting"
      ? "Requesting camera access…"
      : supportsFaceDetection
        ? isFacePositioned
          ? "Face detected"
          : "Position your face inside the guide"
        : "Camera ready";

  return (
    <section className="text-white">
      <header className="text-center">
        <h1 className="text-3xl font-semibold tracking-tight">Liveness Check</h1>
        <p className="mt-1.5 text-base text-white/70">
          Let&apos;s make sure you&apos;re a real human.
        </p>
      </header>

      <div className="mx-auto mt-7 max-w-2xl">
        {cameraStatus === "error" ? (
          <div className="grid min-h-96 place-items-center rounded-3xl border border-white/25 bg-white/7 p-8 text-center backdrop-blur-xl">
            <div>
              <div className="mx-auto grid size-14 place-items-center rounded-full border border-red-300/35 bg-red-400/10 text-2xl">
                !
              </div>
              <h2 className="mt-4 text-lg font-semibold">Camera unavailable</h2>
              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-white/65">
                {cameraError}
              </p>
              <AppButton type="button" className="mt-6" onClick={() => setRetryCount((count) => count + 1)}>
                Try Again
              </AppButton>
            </div>
          </div>
        ) : (
          <div className="relative aspect-video overflow-hidden rounded-3xl border border-white/25 bg-black/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]">
            <video
              ref={videoRef}
              autoPlay
              muted
              playsInline
              className="h-full w-full scale-x-[-1] object-cover"
              aria-label="Live camera preview"
            />

            <div
              className="face-position-guide"
              data-positioned={isFacePositioned}
              aria-hidden="true"
            >
              <div className="face-position-guide-inner" />
            </div>

            <div className="absolute inset-x-4 bottom-4 flex justify-center">
              <div className="rounded-full border border-white/25 bg-black/45 px-5 py-2 text-sm font-medium text-white backdrop-blur-md">
                {statusMessage}
              </div>
            </div>
          </div>
        )}
      </div>

      <footer className="mt-7 flex justify-center gap-3">
        <AppButton
          type="button"
          variant="ghost"
          className="min-w-32 border border-white/20 bg-white/10! text-white!"
          onClick={() => setScreen("camera_preparation")}
        >
          Cancel
        </AppButton>
        {/* TEMPORARY DEVELOPMENT CONTROL:
            Remove this button before production. It bypasses camera capture so the
            remaining verification screens can be developed without camera access. */}
        <AppButton
          type="button"
          variant="ghost"
          className="min-w-32 border border-amber-300/40 bg-amber-300/10! text-amber-100!"
          onClick={() => setScreen("loading")}
        >
          Skip for now
        </AppButton>
        {cameraStatus !== "error" && (
          <AppButton
            type="button"
            className="min-w-44"
            disabled={!isCaptureEnabled || isCapturing}
            onClick={handleCapture}
          >
            {isCapturing ? "Capturing…" : "Capture and Continue"}
          </AppButton>
        )}
      </footer>
    </section>
  );
};

export default FaceCaptureAndLiveness;
