import { Checkbox } from "@glinui/ui";
import { identityDocumentTypes } from "../data/identity-document-types";
import { useVerificationStore } from "../store/verification-store";
import AppButton from "./ui/button";
import VerificationProgress from "./VerificationProgress";

const formatBirthdate = (birthdate: string) => {
  const [year, month, day] = birthdate.split("-").map(Number);

  return new Intl.DateTimeFormat("en-PH", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, day)));
};

const ReviewAndConsent = () => {
  const {
    identitySection,
    idTypeCode,
    idNumber,
    demographicDetails,
    hasConsented,
    setHasConsented,
    setScreen,
  } = useVerificationStore();

  const isIdDetails = identitySection === "id_details";
  const idType =
    identityDocumentTypes.find((documentType) => documentType.value === idTypeCode)?.label ??
    "Not provided";
  const fullName = [
    demographicDetails.firstName,
    demographicDetails.middleName,
    demographicDetails.lastName,
  ]
    .filter(Boolean)
    .join(" ");

  const handleReturnToDetails = () => {
    setScreen("identity");
  };

  return (
    <section className="text-white">
      <header className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Review &amp; Consent</h1>
          <p className="mt-1.5 text-base leading-relaxed text-white/70">
            Please verify your details and provide consent to proceed with verification.
          </p>
        </div>

        <VerificationProgress activeStep={2} />
      </header>

      <div className="mt-8 rounded-3xl border border-white/25 bg-white/7 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.18)] backdrop-blur-xl">
        {isIdDetails ? (
          <section aria-labelledby="identity-document-heading">
            <h2
              id="identity-document-heading"
              className="text-sm font-semibold tracking-[0.12em] text-[#8ca6ff]"
            >
              IDENTITY DOCUMENT
            </h2>

            <dl className="mt-5 grid gap-5 sm:grid-cols-2">
              <div>
                <dt className="text-xs font-medium text-white/55">ID Type</dt>
                <dd className="mt-1 text-base font-medium">{idType}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-white/55">ID Number</dt>
                <dd className="mt-1 text-base font-medium">{idNumber}</dd>
              </div>
            </dl>
          </section>
        ) : (
          <section aria-labelledby="demographic-information-heading">
            <h2
              id="demographic-information-heading"
              className="text-sm font-semibold tracking-[0.12em] text-[#8ca6ff]"
            >
              DEMOGRAPHIC INFORMATION
            </h2>

            <dl className="mt-5 grid gap-5 sm:grid-cols-2">
              <div>
                <dt className="text-xs font-medium text-white/55">Full Name</dt>
                <dd className="mt-1 text-base font-medium">{fullName}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-white/55">Date of Birth</dt>
                <dd className="mt-1 text-base font-medium">
                  {formatBirthdate(demographicDetails.birthdate)}
                </dd>
              </div>
            </dl>
          </section>
        )}

        <div className="mt-6 flex justify-end border-t border-white/15 pt-4">
          <button
            type="button"
            onClick={handleReturnToDetails}
            className="cursor-pointer text-sm font-medium text-[#9bb0ff] transition-colors hover:text-white"
          >
            Edit Details
          </button>
        </div>
      </div>

      <section className="mt-7" aria-labelledby="required-consent-heading">
        <h2 id="required-consent-heading" className="text-sm font-semibold">
          REQUIRED CONSENT
        </h2>

        <div className="mt-3 flex items-start gap-3">
          <Checkbox
            id="verification-consent"
            aria-describedby="verification-consent-description"
            variant="outline"
            size="lg"
            checked={hasConsented}
            onCheckedChange={(checked) => setHasConsented(checked === true)}
            className="mt-0.5 cursor-pointer border-white/45! data-[state=checked]:border-transparent! data-[state=checked]:bg-[#657cff]!"
          />
          <p
            id="verification-consent-description"
            className="text-sm leading-relaxed text-white/75"
          >
            I confirm my details are correct and consent to the facial processing required for
            verification as outlined in the{" "}
            <button type="button" className="cursor-pointer text-[#9bb0ff] underline hover:text-white">
              Privacy Policy
            </button>{" "}
            and{" "}
            <button type="button" className="cursor-pointer text-[#9bb0ff] underline hover:text-white">
              Terms of Service
            </button>
            .
          </p>
        </div>
      </section>

      <footer className="mt-8 flex justify-end gap-3">
        <AppButton
          type="button"
          variant="ghost"
          className="min-w-32 border border-white/20 bg-white/10! text-white!"
          onClick={handleReturnToDetails}
        >
          Back
        </AppButton>
        <AppButton
          type="button"
          className="min-w-48"
          disabled={!hasConsented}
          onClick={() => setScreen("camera_preparation")}
        >
          Confirm and Continue
        </AppButton>
      </footer>
    </section>
  );
};

export default ReviewAndConsent;
