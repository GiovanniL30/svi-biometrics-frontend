import { useVerificationStore } from "../../store/verification-store";
import AppButton from "../ui/button";

const SuccessIcon = () => (
  <div className="relative mx-auto w-fit" aria-hidden="true">
    <span className="absolute -left-5 bottom-1 size-9 rounded-full bg-[#d9e5ff]" />
    <span className="absolute -right-4 -top-2 size-7 rounded-full bg-[#ffd85c]" />
    <div className="relative grid size-28 place-items-center rounded-full border-4 border-[#76bcff] bg-white shadow-[0_0_32px_rgba(78,159,255,0.28)]">
      <svg viewBox="0 0 64 64" className="size-16 text-[#07886f]">
        <circle cx="32" cy="32" r="23" fill="currentColor" />
        <path
          d="m21.5 32.5 7 7 14-15"
          fill="none"
          stroke="white"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="5"
        />
      </svg>
    </div>
  </div>
);

const Sucess = () => {
  const reset = useVerificationStore((state) => state.reset);

  return (
    <section className="flex min-h-[clamp(24rem,52vh,32rem)] flex-col items-center justify-center px-6 py-10 text-center text-white sm:px-10">
      <SuccessIcon />

      <h1 className="mt-10 text-2xl font-semibold tracking-tight">
        Identity Verified Successfully
      </h1>
      <p className="mt-3 max-w-md text-base leading-relaxed text-white/80">
        The captured face matches the enrolled identity.
        <br />
        You&apos;re all set!
      </p>

      <div className="mt-8 rounded-full bg-white px-8 py-3 text-[#535562] shadow-[0_8px_24px_rgba(0,0,0,0.12)]">
        <p className="text-[0.65rem] font-medium tracking-[0.08em]">REFERENCE ID</p>
        <p className="mt-0.5 text-sm font-bold tracking-[0.08em]">V8-9824-AX7</p>
      </div>

      <AppButton
        type="button"
        className="mt-9 min-w-40 rounded-full! px-8! font-semibold"
        onClick={reset}
      >
        Continue
      </AppButton>
    </section>
  );
};

export default Sucess;
