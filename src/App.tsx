// src/App.tsx
import React from "react"
import { GlassCard } from "@glinui/ui"
import image2 from "./assets/image2.svg"
import VerificationModal from "./components/VerificationModal"

export default function App() {
  return (
    <main
      className="flex min-h-screen items-center justify-center bg-cover bg-center bg-no-repeat p-10"
      style={{ backgroundImage: `url(${image2})` }}
    >
      <VerificationModal />

      {/* <div className="mt-8 w-full flex justify-center">
        <GlassCard className="w-full max-w-4xl rounded-3xl p-10 bg-[rgba(20,11,44,0.28)] backdrop-blur-[18px] backdrop-saturate-[120%] border border-white/8 shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_30px_90px_rgba(0,0,0,0.35),0_0_50px_rgba(124,92,255,0.12)]">
          <h2 className="mb-2 text-lg font-semibold text-white/90">Glass Card</h2>
          <p className="text-sm text-white/70">This is a large transparent glass card placed below the preview trigger.</p>
        </GlassCard>
      </div> */}
    </main>
  )
}
