import { Button } from "@glinui/ui";
import { useState } from "react";
import image2 from "./assets/image2.svg";
import FaceCaptureAndLiveness from "./components/FaceCaptureAndLiveness";
import IdentityDetails from "./components/IdentityDetails";
import ReviewAndConsent from "./components/ReviewAndConsent";
import GlassModal from "./components/ui/modal";
import VerficationLoading from "./components/VerficationLoading";
import Failed from "./components/verification-result/Failed";
import Sucess from "./components/verification-result/Sucess";

type Screens = "identity" | "review_consent" | "faceCapture" | "loading" | "success" | "failed";

const renderScreen = (screen: Screens) => {
  switch (screen) {
    case "identity":
      return <IdentityDetails />;
    case "review_consent":
      return <ReviewAndConsent />;
    case "faceCapture":
      return <FaceCaptureAndLiveness />;
    case "loading":
      return <VerficationLoading />;
    case "success":
      return <Sucess />;
    case "failed":
      return <Failed />;
  }
};

const App = () => {
  const [open, setOpen] = useState(false);
  const [screen, setScreen] = useState<Screens>("identity");

  const resetFlow = () => {
    setScreen("identity");
  };

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);

    if (!nextOpen) {
      resetFlow();
    }
  };

  /**
   * Manage state globally to render each screen properly because ung modal iisa lng parang na
   * chachange content lng siya (zustad), para each file nag hahandle and each file nalng mag next
   * ng step
   *
   * ung design :>><<<<<: (adjust nlng HAHAH)
   */
  return (
    <main
      className="flex min-h-screen items-center justify-center bg-cover bg-center bg-no-repeat p-10"
      style={{ backgroundImage: `url(${image2})` }}
    >
      <GlassModal
        trigger={<Button>Open verification</Button>}
        open={open}
        onOpenChange={handleOpenChange}
      >
        {renderScreen(screen)}
      </GlassModal>
    </main>
  );
};

export default App;
