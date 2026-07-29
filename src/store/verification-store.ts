import { create } from "zustand";

export type VerificationScreen =
  | "identity"
  | "review_consent"
  | "face_capture"
  | "loading"
  | "success"
  | "failed";

export type IdentitySection = "id_details" | "demographic_details";

export interface DemographicDetails {
  firstName: string;
  middleName: string;
  lastName: string;
  birthdate: string;
}

interface VerificationState {
  isOpen: boolean;
  screen: VerificationScreen;
  identitySection: IdentitySection;
  idTypeCode: string;
  idNumber: string;
  demographicDetails: DemographicDetails;
  setOpen: (isOpen: boolean) => void;
  setScreen: (screen: VerificationScreen) => void;
  setIdentitySection: (section: IdentitySection) => void;
  setIdTypeCode: (idTypeCode: string) => void;
  setIdNumber: (idNumber: string) => void;
  updateDemographicDetails: (details: Partial<DemographicDetails>) => void;
  reset: () => void;
}

const initialState = {
  isOpen: false,
  screen: "identity" as const,
  identitySection: "id_details" as const,
  idTypeCode: "",
  idNumber: "",
  demographicDetails: {
    firstName: "",
    middleName: "",
    lastName: "",
    birthdate: "",
  },
};

export const useVerificationStore = create<VerificationState>((set) => ({
  ...initialState,
  setOpen: (isOpen) => set({ isOpen }),
  setScreen: (screen) => set({ screen }),
  setIdentitySection: (identitySection) => set({ identitySection }),
  setIdTypeCode: (idTypeCode) => set({ idTypeCode }),
  setIdNumber: (idNumber) => set({ idNumber }),
  updateDemographicDetails: (details) =>
    set((state) => ({
      demographicDetails: { ...state.demographicDetails, ...details },
    })),
  reset: () => set(initialState),
}));
