import { useVerificationStore } from "../store/verification-store";
import AppButton from "./ui/button";
import VerificationProgress from "./VerificationProgress";

const preparationTips = [
  {
    title: "Well-lit area",
    description: "Ensure your face is clearly visible without strong shadows.",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6">
        <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path
          d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth="1.8"
        />
      </svg>
    ),
  },
  {
    title: "No accessories",
    description: "Please remove glasses, hats, or masks for the scan.",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6">
        <path
          d="M4 13.5V12a8 8 0 0 1 16 0v1.5M5 13.5h4l1-2h4l1 2h4M7 17h2M15 17h2"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.8"
        />
      </svg>
    ),
  },
  {
    title: "Just you",
    description: "Make sure no one else is visible in the background.",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6">
        <circle cx="10" cy="8" r="3" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path
          d="M4 19v-1a6 6 0 0 1 12 0v1M17 7a3 3 0 0 1 0 5.8M18 15a5 5 0 0 1 2 4"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth="1.8"
        />
      </svg>
    ),
  },
] as const;

const CameraIcon = () => (
  <svg
    viewBox="0 0 64 64"
    width="64"
    height="64"
    aria-hidden="true"
    className="h-16 w-16 text-white/90"
  >
    <path
      d="M15 21h8l4-6h10l4 6h8a5 5 0 0 1 5 5v23H10V26a5 5 0 0 1 5-5Z"
      fill="none"
      stroke="currentColor"
      strokeLinejoin="round"
      strokeWidth="4"
    />
    <circle cx="32" cy="34" r="7" fill="none" stroke="currentColor" strokeWidth="4" />
  </svg>
);

const CameraPreparation = () => {
  const setScreen = useVerificationStore((state) => state.setScreen);

  return (
    <section className="text-white">
      <header className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Camera Preparation</h1>
          <p className="mt-1.5 text-base leading-relaxed text-white/70">
            Let&apos;s get ready for your face scan.
          </p>
        </div>

        <VerificationProgress activeStep={3} />
      </header>

      <div className="camera-preparation-layout mt-8">
        <ul
          className="flex min-w-0 flex-col justify-center gap-5"
          aria-label="Camera preparation tips"
        >
          {preparationTips.map((tip) => (
            <li key={tip.title} className="flex items-start gap-4">
              <div className="grid size-12 shrink-0 place-items-center rounded-2xl border border-white/25 bg-white/10 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] backdrop-blur-xl">
                {tip.icon}
              </div>
              <div>
                <h2 className="text-base font-semibold">{tip.title}</h2>
                <p className="mt-1 text-sm leading-relaxed text-white/65">{tip.description}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="camera-preparation-preview grid place-items-center overflow-hidden rounded-3xl border border-white/25 bg-white/7 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] backdrop-blur-xl">
          <div className="grid h-36 w-36 place-items-center rounded-full border border-white/20 bg-[#171923]/85 shadow-[0_0_40px_rgba(103,91,255,0.2)] lg:h-44 lg:w-44">
            <CameraIcon />
          </div>
        </div>
      </div>

      <footer className="mt-8 flex justify-end gap-3">
        <AppButton
          type="button"
          variant="ghost"
          className="min-w-32 border border-white/20 bg-white/10! text-white!"
          onClick={() => setScreen("review_consent")}
        >
          Back
        </AppButton>
        <AppButton
          type="button"
          className="min-w-52"
          onClick={() => setScreen("face_capture")}
        >
          Start Face Verification
        </AppButton>
      </footer>
    </section>
  );
};

export default CameraPreparation;
