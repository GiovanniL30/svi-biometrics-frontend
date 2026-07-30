interface VerificationProgressProps {
  activeStep: 1 | 2 | 3;
}

const steps = [1, 2, 3] as const;

const VerificationProgress = ({ activeStep }: VerificationProgressProps) => (
  <ol className="flex items-center gap-2.5" aria-label="Verification progress">
    {steps.map((step) => {
      const isActive = step === activeStep;
      const isComplete = step < activeStep;

      return (
        <li key={step} className="flex items-center gap-2.5">
          <span
            className={
              isActive || isComplete
                ? `grid place-items-center rounded-full bg-linear-to-r from-[#7157ff] to-[#187cff] font-semibold text-white ${
                    isActive
                      ? "size-11 text-lg shadow-[0_0_24px_rgba(103,91,255,0.5)]"
                      : "size-10 text-base shadow-[0_0_16px_rgba(103,91,255,0.35)]"
                  }`
                : "grid size-10 place-items-center rounded-full bg-white text-base font-semibold text-neutral-700"
            }
            aria-current={isActive ? "step" : undefined}
          >
            {step}
          </span>

          {step < 3 && (
            <span
              className={`h-1.5 w-10 rounded-full ${
                isComplete ? "bg-[#6787df]" : "bg-white"
              }`}
            />
          )}
        </li>
      );
    })}
  </ol>
);

export default VerificationProgress;
