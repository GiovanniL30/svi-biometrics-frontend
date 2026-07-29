import type { ButtonHTMLAttributes, ReactNode } from 'react'

type PrimaryButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode
  variant?: 'default' | 'glass' | 'liquid' | 'matte' | 'glow' | 'outline' | 'ghost'
  fullWidth?: boolean
}

export default function PrimaryButton({
  children,
  variant = 'default',
  fullWidth = false,
  className = '',
  ...props
}: PrimaryButtonProps) {
  const baseClasses =
    'rounded-xl px-4 py-2 font-medium transition duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60'

  const variantClasses = {
    default: 'border border-black/10 bg-neutral-900 text-white shadow-[0_12px_26px_-16px_rgba(2,6,23,0.65)] hover:-translate-y-px hover:bg-neutral-800 active:translate-y-0',
    glass: 'relative isolate overflow-hidden border-neutral-300/60 bg-white/50 text-slate-800 backdrop-blur-xl shadow-[0_0_0_1px_rgba(255,255,255,0.4)_inset,0_10px_22px_-14px_rgba(15,23,42,0.18)] hover:-translate-y-px hover:bg-white/60',
    liquid: 'relative isolate overflow-hidden border-neutral-400/40 bg-[radial-gradient(circle_at_16%_12%,rgba(255,255,255,0.95),transparent_44%),linear-gradient(168deg,rgba(255,255,255,0.95),rgba(220,235,255,0.9))] text-slate-900 backdrop-blur-xl shadow-[0_1px_3px_rgba(0,0,0,0.08),0_0_0_1px_rgba(255,255,255,0.5)_inset,0_14px_28px_-16px_rgba(15,23,42,0.22)] hover:-translate-y-px',
    matte: 'relative isolate overflow-hidden border-black/10 bg-[linear-gradient(180deg,rgb(250,250,250),rgb(234,234,236))] text-neutral-900 shadow-[0_1px_0_rgba(255,255,255,0.92)_inset,0_8px_18px_-14px_rgba(15,23,42,0.3)] hover:-translate-y-px',
    glow: 'border-white/20 bg-neutral-900 text-white shadow-[0_0_0_1px_rgba(255,255,255,0.12)_inset,0_10px_18px_-12px_rgba(2,6,23,0.55),0_0_24px_rgba(255,255,255,0.2)] hover:-translate-y-px',
    outline: 'border border-slate-300 bg-white/75 text-slate-800 shadow-sm hover:-translate-y-px hover:bg-white',
    ghost: 'border-transparent bg-transparent text-slate-700 hover:bg-slate-100 hover:border-white/10',
  }

  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${fullWidth ? 'w-full' : ''} ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  )
}
