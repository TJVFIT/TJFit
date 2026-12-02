import type { Metadata } from "next";

import { Logo } from "@/components/ui/Logo";

export const metadata: Metadata = {
  title: "Yakında geri dönüyoruz | TJFit",
  description:
    "TJFit is being rebuilt. Explore our other projects while we prepare the next version.",
  robots: { index: false, follow: false }
};

function RebuildMark() {
  return (
    <svg
      viewBox="0 0 320 264"
      role="img"
      aria-label="A TJFit robot holding a dumbbell with a heart at its center"
      className="h-auto w-full max-w-[290px] overflow-visible sm:max-w-[340px]"
    >
      <defs>
        <linearGradient id="tj-rebuild-shell" x1="95" y1="58" x2="226" y2="218" gradientUnits="userSpaceOnUse">
          <stop stopColor="#EDE9FE" stopOpacity="0.96" />
          <stop offset="0.48" stopColor="#A78BFA" stopOpacity="0.84" />
          <stop offset="1" stopColor="#7C3AED" stopOpacity="0.72" />
        </linearGradient>
        <linearGradient id="tj-rebuild-metal" x1="61" y1="194" x2="262" y2="216" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F5F3FF" stopOpacity="0.9" />
          <stop offset="0.46" stopColor="#C4B5FD" stopOpacity="0.75" />
          <stop offset="1" stopColor="#8B5CF6" stopOpacity="0.78" />
        </linearGradient>
        <radialGradient id="tj-rebuild-core" cx="0" cy="0" r="1" gradientTransform="translate(160 164) rotate(90) scale(44)" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F5F3FF" stopOpacity="0.15" />
          <stop offset="1" stopColor="#A855F7" stopOpacity="0.03" />
        </radialGradient>
        <filter id="tj-rebuild-soft" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
      </defs>

      <circle cx="160" cy="132" r="113" fill="#A855F7" fillOpacity="0.1" filter="url(#tj-rebuild-soft)" />
      <circle cx="160" cy="132" r="106" fill="none" stroke="#C4B5FD" strokeOpacity="0.18" strokeDasharray="3 11" />
      <circle cx="160" cy="132" r="89" fill="#0C0C0E" fillOpacity="0.62" stroke="#C4B5FD" strokeOpacity="0.15" />

      <path d="M160 38V26M149 26H171" stroke="#C4B5FD" strokeWidth="4" strokeLinecap="round" />
      <circle cx="160" cy="22" r="5" fill="#A855F7" />

      <rect x="106" y="52" width="108" height="82" rx="34" fill="url(#tj-rebuild-shell)" stroke="#F5F3FF" strokeOpacity="0.5" strokeWidth="1.5" />
      <rect x="116" y="64" width="88" height="48" rx="20" fill="#111114" fillOpacity="0.76" stroke="#DDD6FE" strokeOpacity="0.28" />
      <g className="tj-rebuild-eye">
        <rect x="130" y="82" width="22" height="10" rx="5" fill="#F5F3FF" />
        <rect x="135" y="84" width="8" height="6" rx="3" fill="#7C3AED" />
      </g>
      <g className="tj-rebuild-eye">
        <rect x="168" y="82" width="22" height="10" rx="5" fill="#F5F3FF" />
        <rect x="177" y="84" width="8" height="6" rx="3" fill="#7C3AED" />
      </g>
      <path d="M148 106C155 110 165 110 172 106" fill="none" stroke="#DDD6FE" strokeOpacity="0.58" strokeWidth="2.5" strokeLinecap="round" />

      <path d="M124 135L101 161L109 172L134 151" fill="none" stroke="url(#tj-rebuild-shell)" strokeWidth="17" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M196 135L219 161L211 172L186 151" fill="none" stroke="url(#tj-rebuild-shell)" strokeWidth="17" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="119" y="124" width="82" height="83" rx="31" fill="url(#tj-rebuild-core)" stroke="#C4B5FD" strokeOpacity="0.52" strokeWidth="1.5" />
      <path d="M139 181C145 191 175 191 181 181" fill="none" stroke="#C4B5FD" strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" />
      <path
        className="tj-rebuild-heart"
        d="M160 176.5C156.2 171.7 146.5 165.5 146.5 157.4C146.5 151.8 150.7 147.5 156 147.5C158.5 147.5 161 148.7 162.7 150.7C164.5 148.7 167 147.5 169.5 147.5C174.8 147.5 179 151.8 179 157.4C179 165.5 169.3 171.7 160 176.5Z"
        fill="#F5F3FF"
      />

      <g aria-hidden="true">
        <path d="M87 197H233" stroke="url(#tj-rebuild-metal)" strokeWidth="8" strokeLinecap="round" />
        <path d="M73 184V210M82 180V214M238 184V210M247 180V214" stroke="#C4B5FD" strokeWidth="8" strokeLinecap="round" />
        <path d="M65 188V206M255 188V206" stroke="#8B5CF6" strokeWidth="10" strokeLinecap="round" />
        <circle cx="101" cy="197" r="9" fill="#111114" stroke="#EDE9FE" strokeOpacity="0.72" strokeWidth="3" />
        <circle cx="219" cy="197" r="9" fill="#111114" stroke="#EDE9FE" strokeOpacity="0.72" strokeWidth="3" />
      </g>

      <path d="M141 209L132 229H188L179 209" fill="#A855F7" fillOpacity="0.18" stroke="#C4B5FD" strokeOpacity="0.28" />
      <path d="M129 229H191" stroke="#C4B5FD" strokeOpacity="0.42" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export default function ComingSoonPage() {
  return (
    <main className="relative isolate flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden bg-background px-6 py-12 text-center text-white sm:px-8 sm:py-10">
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[min(96vw,720px)] w-[min(96vw,720px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.14)_0%,rgba(168,85,247,0.05)_34%,transparent_68%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(237,233,254,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(237,233,254,0.035)_1px,transparent_1px)] [background-size:42px_42px] [mask-image:radial-gradient(ellipse_at_center,black_0%,transparent_72%)]"
        aria-hidden
      />

      <div className="relative z-10 flex w-full max-w-2xl flex-col items-center">
        <Logo variant="icon" size="auth" glow linked={false} />

        <div className="mt-5 w-full">
          <RebuildMark />
        </div>

        <div className="mt-2 max-w-xl">
          <h1 className="font-display text-4xl font-bold tracking-[-0.04em] text-[#F6F3ED] sm:text-5xl">
            Yakında geri dönüyoruz.
          </h1>
          <p className="mt-4 text-pretty text-base leading-relaxed text-[#DDD6FE] sm:text-lg">
            TJFit&apos;i yeniden inşa ediyoruz. Bu sırada diğer projelerimizi inceleyebilirsiniz.
          </p>

          <p className="mt-5 text-pretty text-sm leading-relaxed text-white/58 sm:text-base">
            We&apos;ll be back soon. We&apos;re rebuilding TJFit. In the meantime, you can explore our other projects.
          </p>
        </div>

        <nav aria-label="Other ARGE projects" className="mt-9 grid w-full max-w-md gap-3 sm:grid-cols-2">
          <a
            href="https://argefabrika.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-[#C4B5FD]/25 bg-[#15121C]/72 px-5 text-sm font-semibold tracking-[0.08em] text-[#F5F3FF] transition duration-300 hover:border-[#C4B5FD]/55 hover:bg-[#211831] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4B5FD]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.98]"
          >
            <span>ARGE FABRİKA</span>
            <svg viewBox="0 0 16 16" aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" fill="none">
              <path d="M3 8H13M9 4L13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          <a
            href="https://argedijital.shop"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-[#C4B5FD]/25 bg-[#15121C]/72 px-5 text-sm font-semibold tracking-[0.08em] text-[#F5F3FF] transition duration-300 hover:border-[#C4B5FD]/55 hover:bg-[#211831] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4B5FD]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.98]"
          >
            <span>ARGE DİJİTAL SHOP</span>
            <svg viewBox="0 0 16 16" aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" fill="none">
              <path d="M3 8H13M9 4L13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </nav>
      </div>

      <style>{`
        @keyframes tj-rebuild-blink {
          0%, 40%, 48%, 100% { transform: scaleY(1); }
          44% { transform: scaleY(0.08); }
        }

        @keyframes tj-rebuild-heartbeat {
          0%, 60%, 100% { transform: scale(1); opacity: 0.82; }
          12% { transform: scale(1.18); opacity: 1; }
          24% { transform: scale(0.94); opacity: 0.88; }
          36% { transform: scale(1.12); opacity: 1; }
        }

        .tj-rebuild-eye,
        .tj-rebuild-heart {
          transform-box: fill-box;
          transform-origin: center;
          will-change: transform;
        }

        .tj-rebuild-eye {
          animation: tj-rebuild-blink 5.4s ease-in-out infinite;
        }

        .tj-rebuild-heart {
          animation: tj-rebuild-heartbeat 1.35s cubic-bezier(0.45, 0, 0.55, 1) infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .tj-rebuild-eye,
          .tj-rebuild-heart {
            animation: none;
          }
        }
      `}</style>
    </main>
  );
}
