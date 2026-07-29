import { create } from "zustand";

export type VerificationScreen =
  | "identity"
  | "review_consent"
  | "camera_preparation"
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
  hasConsented: boolean;
  faceCapture: Blob | null;
  setOpen: (isOpen: boolean) => void;
  setScreen: (screen: VerificationScreen) => void;
  setIdentitySection: (section: IdentitySection) => void;
  setIdTypeCode: (idTypeCode: string) => void;
  setIdNumber: (idNumber: string) => void;
  updateDemographicDetails: (details: Partial<DemographicDetails>) => void;
  setHasConsented: (hasConsented: boolean) => void;
  setFaceCapture: (faceCapture: Blob | null) => void;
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
  hasConsented: false,
  faceCapture: null,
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
  setHasConsented: (hasConsented) => set({ hasConsented }),
  setFaceCapture: (faceCapture) => set({ faceCapture }),
  reset: () => set(initialState),
}));
