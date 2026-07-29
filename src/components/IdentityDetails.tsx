import { identityDocumentTypes } from "../data/identity-document-types";
import { useVerificationStore, type IdentitySection } from "../store/verification-store";
import AppButton from "./ui/button";
import GlassInput from "./ui/input";
import GlassSelect from "./ui/select";

const sections: Array<{ value: IdentitySection; label: string }> = [
  { value: "id_details", label: "ID Details" },
  { value: "demographic_details", label: "Demographic Details" },
];

const IdentityDetails = () => {
  const {
    identitySection,
    idTypeCode,
    idNumber,
    demographicDetails,
    setIdentitySection,
    setIdTypeCode,
    setIdNumber,
    updateDemographicDetails,
    setScreen,
    reset,
  } = useVerificationStore();

  const isIdDetails = identitySection === "id_details";
  const isIdDetailsComplete = Boolean(idTypeCode && idNumber.trim());
  const isDemographicDetailsComplete = Boolean(
    demographicDetails.firstName.trim() &&
      demographicDetails.lastName.trim() &&
      demographicDetails.birthdate,
  );
  const canContinue = isIdDetails ? isIdDetailsComplete : isDemographicDetailsComplete;

  const handleContinue = () => {
    if (isIdDetails) {
      setIdentitySection("demographic_details");
      return;
    }

    setScreen("review_consent");
  };

  return (
    <section className="text-white">
      <header className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
        <div className="flex items-center gap-4">
          <div className="grid size-11 shrink-0 place-items-center rounded-full border-2 border-white text-xl">
            ✓
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Identity Verification</h1>
            <p className="mt-0.5 text-sm text-white/75">
              Step 1 of 2: {isIdDetails ? "ID Details" : "Demographic Details"}
            </p>
          </div>
        </div>

        <ol className="flex items-center gap-2.5" aria-label="Verification progress">
          {[1, 2, 3].map((step) => (
            <li key={step} className="flex items-center gap-2.5">
              <span
                className={
                  step === 1
                    ? "grid size-11 place-items-center rounded-full bg-linear-to-r from-[#7157ff] to-[#187cff] text-lg font-semibold shadow-[0_0_24px_rgba(103,91,255,0.5)]"
                    : "grid size-10 place-items-center rounded-full bg-white text-base font-semibold text-neutral-700"
                }
                aria-current={step === 1 ? "step" : undefined}
              >
                {step}
              </span>
              {step < 3 && (
                <span
                  className={`h-1.5 w-10 rounded-full ${step === 1 ? "bg-[#6787df]" : "bg-white"}`}
                />
              )}
            </li>
          ))}
        </ol>
      </header>

      <div className="mt-8">
        <h2 className="text-3xl font-medium tracking-tight">Let&apos;s get the details</h2>
        <p className="mt-1.5 max-w-3xl text-base leading-relaxed text-white/70">
          Please provide your official identification information exactly as it appears on your
          document.
        </p>
      </div>

      <div
        className="mt-8 grid grid-cols-2 rounded-full border border-white/35 bg-white/5 p-1"
        role="tablist"
        aria-label="Identity information"
      >
        {sections.map((section) => {
          const isActive = identitySection === section.value;

          return (
            <button
              key={section.value}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setIdentitySection(section.value)}
              className={`cursor-pointer rounded-full border px-4 py-2.5 text-sm font-medium transition-all ${
                isActive
                  ? "border-white/25 bg-white/15 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.3)] backdrop-blur-xl"
                  : "border-transparent text-white/70 hover:bg-white/8 hover:text-white"
              }`}
            >
              {section.label}
            </button>
          );
        })}
      </div>

      {isIdDetails ? (
        <form className="mt-8 space-y-6" onSubmit={(event) => event.preventDefault()}>
          <label className="block">
            <span className="mb-2 block text-sm font-medium">ID Type</span>
            <GlassSelect
              size="lg"
              options={[...identityDocumentTypes]}
              placeholder="Select an ID type"
              value={idTypeCode}
              onChange={(event) => setIdTypeCode(event.target.value)}
              required
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-medium">ID No.</span>
            <GlassInput
              size="lg"
              value={idNumber}
              onChange={(event) => setIdNumber(event.target.value)}
              placeholder="Enter your ID number"
              autoComplete="off"
              required
            />
          </label>
        </form>
      ) : (
        <form
          className="mt-8 grid gap-6 sm:grid-cols-2"
          onSubmit={(event) => event.preventDefault()}
        >
          <label className="block">
            <span className="mb-2 block text-sm font-medium">First Name</span>
            <GlassInput
              size="lg"
              value={demographicDetails.firstName}
              onChange={(event) =>
                updateDemographicDetails({ firstName: event.target.value })
              }
              placeholder="Enter your first name"
              autoComplete="given-name"
              required
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-medium">
              Middle Name <span className="font-normal text-white/55">(optional)</span>
            </span>
            <GlassInput
              size="lg"
              value={demographicDetails.middleName}
              onChange={(event) =>
                updateDemographicDetails({ middleName: event.target.value })
              }
              placeholder="Enter your middle name"
              autoComplete="additional-name"
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-medium">Last Name</span>
            <GlassInput
              size="lg"
              value={demographicDetails.lastName}
              onChange={(event) =>
                updateDemographicDetails({ lastName: event.target.value })
              }
              placeholder="Enter your last name"
              autoComplete="family-name"
              required
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-medium">Birthdate</span>
            <GlassInput
              type="date"
              size="lg"
              value={demographicDetails.birthdate}
              onChange={(event) =>
                updateDemographicDetails({ birthdate: event.target.value })
              }
              autoComplete="bday"
              required
            />
          </label>
        </form>
      )}

      <footer className="mt-9 flex justify-end gap-3">
        <AppButton
          type="button"
          variant="ghost"
          className="min-w-32 border border-white/20 bg-white/10! text-white!"
          onClick={reset}
        >
          Cancel
        </AppButton>
        <AppButton
          type="button"
          className="min-w-40"
          disabled={!canContinue}
          onClick={handleContinue}
        >
          Continue
        </AppButton>
      </footer>
    </section>
  );
};

export default IdentityDetails;
