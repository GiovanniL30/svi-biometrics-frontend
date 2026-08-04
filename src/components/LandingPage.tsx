import { useVerificationStore } from "../store/verification-store";
import AppButton from "./ui/button";

const LandingPage = () => {
  const setOpen = useVerificationStore((state) => state.setOpen);

  return (
    <div className="relative min-h-screen py-10 text-white">
      <nav aria-label="Primary navigation" className="relative z-10 mx-auto mt-1 flex w-[min(94vw,56rem)] items-center justify-between rounded-full border border-white/20 bg-black/35 px-5 py-4 shadow-[0_12px_36px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl sm:px-7">
        <a href="#" className="text-base font-bold text-white">SVI Biometrics</a>
        <div className="hidden items-center gap-7 text-xs text-white/75 sm:flex">
          <button type="button" onClick={() => setOpen(true)} className="cursor-pointer text-[#f8d6ff] font-bold underline decoration-[#f8d6ff]/60 underline-offset-4 decoration-2 transition-colors hover:text-white">Verify</button>
          <a href="#security" className="transition-colors hover:text-white">Security</a>
          <a href="#features" className="transition-colors hover:text-white">Documentation</a>
          <a href="#features" className="transition-colors hover:text-white">Help</a>
        </div>
      </nav>

      <section className="relative z-10 mx-auto flex w-[min(92vw,76rem)] flex-col items-center px-2 text-center sm:pt-13">
        <h1 className="max-w-2xl text-3xl leading-[1.03] font-bold tracking-[-0.035em] sm:text-3xl lg:text-[2.5rem]">Identity Verification Made Simple, Secure, and Stable</h1>
        <p className="mt-5 max-w-4xl text-sm leading-relaxed text-white/75 sm:text-base">Verify identities with confidence using facial recognition, liveness detection, and intelligent identity verification.<br className="hidden sm:block" /> SVI Biometrics delivers fast, secure, and reliable verification for enterprise applications and digital services.</p>
        <AppButton type="button" onClick={() => setOpen(true)} className="mt-7 rounded-full! px-7! py-5! text-sm shadow-[0_8px_30px_rgba(58,99,255,0.35)]">
          Start Verification
          <svg aria-hidden="true" viewBox="0 0 20 20" className="ml-1.5 size-4" fill="none"><path d="M4 10h11m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </AppButton>

        <div id="features" className="mt-9 grid w-full max-w-4xl gap-5 text-left md:grid-cols-12">
          <article id="security" className="rounded-[2rem] border border-white/25 bg-white/[0.045] p-7 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_20px_45px_rgba(0,0,0,0.16)] backdrop-blur-xl md:col-span-8">
            <div className="grid size-12 place-items-center rounded-full bg-white/20 text-white"><svg aria-hidden="true" viewBox="0 0 24 24" className="size-7" fill="none"><path d="M12 3.5 18 6v5.2c0 4-2.45 7.28-6 8.8-3.55-1.52-6-4.8-6-8.8V6l6-2.5Z" fill="currentColor" fillOpacity=".8" /><path d="M12 7v8m-2-5h4" stroke="#7763A8" strokeWidth="1.4" strokeLinecap="round" /></svg></div>
            <h2 className="mt-5 text-xl font-semibold">Enterprise-Grade Security</h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/70">Protect every verification with encrypted biometric processing, secure identity workflows, and comprehensive audit trails built for enterprise environments.</p>
          </article>

          <article className="flex flex-col items-center justify-center rounded-[2rem] border border-white/25 bg-white/[0.045] p-7 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_20px_45px_rgba(0,0,0,0.16)] backdrop-blur-xl md:col-span-4">
            <div className="grid size-12 place-items-center rounded-full bg-[#d59cff] text-[#361076]"><svg aria-hidden="true" viewBox="0 0 24 24" className="size-7" fill="none"><path d="m13.4 2.8-6.1 10h4.2l-.9 8.4 6.1-10h-4.2l.9-8.4Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg></div>
            <h2 className="mt-4 text-lg font-semibold">Lightning Fast</h2>
            <p className="mt-1 text-sm text-white/65">Verified in under <span className="text-[#b268ff]">60 seconds.</span></p>
          </article>

          <article className="flex min-h-52 flex-col items-center justify-center rounded-[2rem] border border-white/25 bg-white/[0.045] p-6 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_20px_45px_rgba(0,0,0,0.16)] backdrop-blur-xl md:col-span-3">
            <div className="grid size-12 place-items-center rounded-full bg-[#7251bd] text-white"><svg aria-hidden="true" viewBox="0 0 24 24" className="size-7" fill="none"><circle cx="10" cy="9" r="3" stroke="currentColor" strokeWidth="1.5" /><path d="M4.8 18c.8-3 2.6-4.5 5.2-4.5s4.4 1.5 5.2 4.5M17 8.5l1.3 1.3L21 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg></div>
            <h2 className="mt-4 text-lg leading-tight font-semibold">Facial<br />Recognition</h2>
          </article>

          <article className="flex min-h-52 flex-col items-center justify-center rounded-[2rem] border border-white/25 bg-white/[0.045] p-6 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_20px_45px_rgba(0,0,0,0.16)] backdrop-blur-xl md:col-span-3">
            <div className="grid size-12 place-items-center rounded-full bg-[#5a10ca] text-white"><svg aria-hidden="true" viewBox="0 0 24 24" className="size-7" fill="none"><path d="M8 4H6a2 2 0 0 0-2 2v2m12-4h2a2 2 0 0 1 2 2v2M8 20H6a2 2 0 0 1-2-2v-2m12 4h2a2 2 0 0 0 2-2v-2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /><circle cx="9" cy="10" r=".9" fill="currentColor" /><circle cx="15" cy="10" r=".9" fill="currentColor" /><path d="M9 14c.8.65 1.8 1 3 1s2.2-.35 3-1" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></svg></div>
            <h2 className="mt-4 text-lg leading-tight font-semibold">Liveness<br />Detection</h2>
          </article>

          <article className="flex min-h-52 items-center rounded-[2rem] border border-white/25 bg-white/[0.045] p-7 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_20px_45px_rgba(0,0,0,0.16)] backdrop-blur-xl md:col-span-6">
            <div>
              <div className="grid size-12 place-items-center rounded-full bg-[#d6dcff] text-[#2854e8]"><svg aria-hidden="true" viewBox="0 0 24 24" className="size-7" fill="none"><rect x="4" y="5" width="16" height="14" rx="2.5" stroke="currentColor" strokeWidth="1.5" /><circle cx="10" cy="11" r="2" stroke="currentColor" strokeWidth="1.3" /><path d="M7.5 16c.4-1.7 1.25-2.5 2.5-2.5s2.1.8 2.5 2.5M15 10h2m-2 3h2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" /></svg></div>
              <h2 className="mt-4 text-lg font-semibold">Identity Verification</h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-white/70">Validate identities by combining biometric verification with government-issued identity documents.</p>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
