import { useVerificationStore } from "../../store/verification-store";
import AppButton from "../ui/button";

const failureReasons = [
  {
    title: "Face Did Not Match",
    description:
      "The live selfie didn't match the photo on your provided ID. Ensure you are in a well-lit area and looking directly at the camera.",
    icon: (
      <svg viewBox="0 0 32 32" className="size-7" aria-hidden="true">
        <path
          d="M7 12V9a2 2 0 0 1 2-2h3M20 7h3a2 2 0 0 1 2 2v3M25 20v3a2 2 0 0 1-2 2h-3M12 25H9a2 2 0 0 1-2-2v-3"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth="1.8"
        />
        <circle cx="16" cy="15" r="4" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path
          d="M10.5 24c.9-3 2.8-4.5 5.5-4.5s4.6 1.5 5.5 4.5"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth="1.8"
        />
      </svg>
    ),
  },
  {
    title: "Identity Record Not Found",
    description:
      "We couldn't locate matching records for the details provided. Double-check your legal name and document numbers.",
    icon: (
      <svg viewBox="0 0 32 32" className="size-7" aria-hidden="true">
        <path
          d="M9 5.5h10l5 5V26H9z"
          fill="none"
          stroke="currentColor"
          strokeLinejoin="round"
          strokeWidth="1.8"
        />
        <path
          d="M19 5.5v5h5M13 16h7M13 20h5"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.8"
        />
      </svg>
    ),
  },
] as const;

const ErrorIcon = () => (
  <div
    className="mx-auto grid size-20 place-items-center rounded-full border-4 border-white bg-white/20 shadow-[0_0_28px_rgba(225,42,76,0.25)]"
    aria-hidden="true"
  >
    <div className="grid size-10 place-items-center rounded-full bg-[#d91938] text-xl font-bold">
      !
    </div>
  </div>
);

const Failed = () => {
  const { reset, setFaceCapture, setScreen } = useVerificationStore();

  const handleRetry = () => {
    setFaceCapture(null);
    setScreen("success");
    // preset retry verification button to successful verification, change in prod
  };

  return (
    <section className="max-h-[calc(100dvh-4rem)] overflow-x-hidden overflow-y-auto overscroll-contain text-center text-white sm:px-10 sm:py-5">
      <ErrorIcon />

      <h1 className="mt-3 text-3xl font-semibold tracking-tight">Verification Failed</h1>
      <p className="mt-1 text-xs font-medium tracking-[0.08em] text-white/85">
        ERROR CODE: BV-003
      </p>

      <div className="mt-5 space-y-4 text-left">
        {failureReasons.map((reason) => (
          <article
            key={reason.title}
            className="flex gap-5 rounded-[1.75rem] border border-white/25 bg-white/6 px-4 py-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.14)]"
          >
            <div className="grid size-10 shrink-0 place-items-center rounded-full border border-white/20 bg-white/20 text-white">
              {reason.icon}
            </div>
            <div className="min-w-0">
              <h2 className="text-md font-medium">{reason.title}</h2>
              <p className="text-sm text-white/75">{reason.description}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-5 flex flex-col items-center">
        <AppButton
          type="button"
          className="w-full rounded-full! text-base font-semibold"
          onClick={handleRetry}
        >
          Retry Verification
        </AppButton>

        <AppButton
          type="button"
          variant="ghost"
          className="mt-5 min-w-64 rounded-full! border border-white/30 bg-white/15! px-8! text-base text-white!"
        >
          Contact Support
        </AppButton>

        <button
          type="button"
          className="mt-4 cursor-pointer text-xs font-medium text-white/85 transition-colors hover:text-white"
          onClick={reset}
        >
          Exit Verification
        </button>
      </div>
    </section>
  );
};

export default Failed;
