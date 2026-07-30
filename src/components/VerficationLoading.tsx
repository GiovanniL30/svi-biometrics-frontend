import { useEffect } from "react";
import { useVerificationStore } from "../store/verification-store";

const VerificationTimerIcon = () => (
  <svg viewBox="0 0 48 48" className="size-10" aria-hidden="true">
    <path
      d="M24 14.5a10.5 10.5 0 1 0 10.5 10.5"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="2.4"
    />
    <path
      d="M24 10v4.5M20.5 10h7M33 15l2.5 2.5M24 20v5l4 2.5"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2.4"
    />
    <path
      d="M31 14.5h4v4"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2.4"
    />
  </svg>
);

const VerficationLoading = () => {
  const { faceCapture, setScreen } = useVerificationStore();

  useEffect(() => {
    const verificationTimer = window.setTimeout(() => {
      setScreen(faceCapture ? "success" : "failed");
    }, 2500);

    return () => window.clearTimeout(verificationTimer);
  }, [faceCapture, setScreen]);

  return (
    <section
      className="flex min-h-[clamp(24rem,52vh,32rem)] flex-col items-center justify-center px-6 py-10 text-center text-white sm:px-10"
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <div className="grid size-28 place-items-center rounded-full bg-white/15 shadow-[0_0_34px_rgba(108,83,255,0.2)]">
        <div className="grid size-20 place-items-center rounded-full bg-white text-[#1652d4] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.8)]">
          <VerificationTimerIcon />
        </div>
      </div>

      <h1 className="mt-10 text-2xl font-semibold tracking-tight">Verifying Identity</h1>
      <p className="mt-3 text-base text-white/75">Comparing facial information...</p>

      <div className="mt-11 flex items-center gap-3" aria-hidden="true">
        <span className="size-4 animate-bounce rounded-full bg-white motion-reduce:animate-none" />
        <span
          className="size-4 animate-bounce rounded-full bg-[#775bff] motion-reduce:animate-none"
          style={{ animationDelay: "120ms" }}
        />
        <span
          className="size-4 animate-bounce rounded-full bg-[#197cff] motion-reduce:animate-none"
          style={{ animationDelay: "240ms" }}
        />
      </div>

      <p className="mt-11 text-xs font-medium tracking-wide text-white/90">
        PLEASE DO NOT CLOSE THIS WINDOW
      </p>
    </section>
  );
};

export default VerficationLoading;
