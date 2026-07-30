# SVI-Biometrics

A React-based identity verification (KYC) wizard with face/liveness detection.

## Tech Stack

- **Framework:** React 19, TypeScript 6, Vite 8
- **UI Library:** Glin UI (`@glinui/ui`, `@glinui/tokens`)
- **Styling:** Tailwind CSS v4
- **State Management:** Zustand

## Theming & Styling

The project uses **Glin UI** as the base component library, building on top of it with custom wrappers and overrides.

### Typography

- **Font Family:** SF Pro (local OTF files in `src/fonts/SF_Pro/`) — regular, medium, bold, and italic variants
- **Font Scaling:** Defined by Glin tokens (`@glinui/tokens/theme.css`)

### Colors

- **Primary Gradient:** `#7C5CFF` to `#0F77FF` (linear gradient used on buttons and active progress steps)
- **Accent Blue:** `#8CA6FF`, `#9BB0FF` (labels and links)
- **Success Green:** `rgb(110 231 183)` (face guide when face is positioned)
- **Glass Surface:** White at various opacities (5–15%) on dark backgrounds with backdrop blur
- **Overlay:** Semi-transparent black (`rgba(0 0 0 / 0.28)`) for the face guide cutout

### CSS Overrides (`src/css/overrides.css`)

Built on top of Glin UI classes:

- Removes Glin's modal dark backdrop overlay so the background image remains fully visible
- Replaces modal backdrop blur with custom `10px` blur on `[role="dialog"]`
- Hides Glin's default close button on the modal
- Adds the oval face-positioning guide overlay with animated border color transitions
- Defines the camera preparation two-column layout (tips + camera preview)

## How It Works

A single-page modal wizard driven by a Zustand store with 7 screens:

1. **Identity Details** — User selects an ID type (Philippine government ID) and enters the ID number, then fills in demographic details (name, birthdate).
2. **Review & Consent** — User reviews entered information and checks a consent checkbox for facial data processing.
3. **Camera Preparation** — Displays preparation tips before the face scan.
4. **Face Capture & Liveness** — Opens the front-facing camera, detects face position using the browser's `FaceDetector` API (Chromium), and captures a JPEG frame when the face is properly positioned.
5. **Loading** — Placeholder screen (simulates verification processing).
6. **Success** — Placeholder screen (verification passed).
7. **Failed** — Placeholder screen (verification failed).

Navigation between screens is managed by `useVerificationStore` Zustand store. The captured face blob, identity details, and consent status are all held in the store and reset when the modal closes.

The 3-step progress indicator (visible in screens 1–3) tracks identity entry, review, and face capture phases.
