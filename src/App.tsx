import image2 from "./assets/image2.svg";
import type { ComponentType } from "react";
import CameraPreparation from "./components/CameraPreparation";
import FaceCaptureAndLiveness from "./components/FaceCaptureAndLiveness";
import IdentityDetails from "./components/IdentityDetails";
import LandingPage from "./components/LandingPage";
import ReviewAndConsent from "./components/ReviewAndConsent";
import GlassModal from "./components/ui/modal";
import VerficationLoading from "./components/VerficationLoading";
import Failed from "./components/verification-result/Failed";
import Sucess from "./components/verification-result/Sucess";
import {
  useVerificationStore,
  type VerificationScreen,
} from "./store/verification-store";

const screens: Record<VerificationScreen, ComponentType> = {
  identity: IdentityDetails,
  review_consent: ReviewAndConsent,
  camera_preparation: CameraPreparation,
  face_capture: FaceCaptureAndLiveness,
  loading: VerficationLoading,
  success: Sucess,
  failed: Failed,
};

const App = () => {
  const { isOpen, screen, setOpen, reset } = useVerificationStore();
  const Screen = screens[screen];

  const handleOpenChange = (nextOpen: boolean) => {
    if (nextOpen) {
      setOpen(true);
      return;
    }

    if (screen === "loading") {
      return;
    }

    reset();
  };

  return (
    <main
      className={`relative min-h-screen bg-black ${isOpen ? "flex items-center justify-center p-4 sm:p-10" : "overflow-hidden"}`}
    >
      <div
        aria-hidden="true"
        className="fixed inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${image2})` }}
      />
      {!isOpen ? (
        <LandingPage />
      ) : (
        <GlassModal
          open={isOpen}
          onOpenChange={handleOpenChange}
          hideFooter
          contentClassName={
            screen === "loading" || screen === "success"
              ? "w-[min(92vw,35rem)]! max-w-none! rounded-[2rem]! border-white/30! bg-white/6! p-0!"
              : screen === "failed"
                ? "max-h-[calc(100vh-2rem)] w-[min(92vw,40rem)]! max-w-none! overflow-y-auto rounded-[2rem]! border-white/30! bg-white/6! p-0!"
                : "w-[min(92vw,56rem)]! max-w-none! p-6! sm:p-8!"
          }
        >
          <Screen />
        </GlassModal>
      )}
    </main>
  );
};

export default App;
