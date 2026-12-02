import type { Metadata } from "next";
import Image from "next/image";

import { RebuildBackdrop } from "@/components/coming-soon/rebuild-backdrop";
import styles from "@/components/coming-soon/rebuild-backdrop.module.css";

export const metadata: Metadata = {
  title: "TJFit yeniden inşa ediliyor | TJFit",
  description:
    "TJFit is rebuilding TJAI and its programs. Explore our other projects while we prepare the next version.",
  robots: { index: false, follow: false }
};

function SuppliedLogo() {
  return (
    <div className="relative mx-auto aspect-[27/11] w-full max-w-[min(92vw,640px)]">
      <Image
        src="/brand/tjfit-rebuild-logo.png"
        alt="TJFit logo featuring a robot, heart, and dumbbell"
        fill
        priority
        sizes="(max-width: 640px) 92vw, 640px"
        className="object-cover mix-blend-multiply"
      />
      <svg viewBox="0 0 1080 440" aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" preserveAspectRatio="none">
        <g className={styles.eyelid}>
          <rect x="127" y="146" width="50" height="33" rx="16.5" fill="#47096A" />
        </g>
        <g className={styles.eyelid}>
          <rect x="211" y="146" width="50" height="33" rx="16.5" fill="#47096A" />
        </g>
        <path
          className={styles.heart}
          d="M690 196C682 187 646 161 646 143C646 127 658 119 670 119C679 119 686 124 690 132C694 124 702 119 711 119C723 119 734 127 734 143C734 162 698 188 690 196Z"
          fill="#49096A"
        />
      </svg>
    </div>
  );
}

export default function ComingSoonPage() {
  return (
    <main className="relative isolate flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden bg-[#EEDDF2] px-6 py-8 text-center text-[#351044] sm:px-8 sm:py-10">
      <RebuildBackdrop />

      <div className="relative z-10 flex w-full max-w-4xl flex-col items-center">
        <SuppliedLogo />

        <div className="mt-2 max-w-3xl">
          <h1 className="font-display text-3xl font-bold tracking-[-0.04em] text-[#3F0B62] sm:text-4xl md:text-5xl">
            Herkes için, her yerde sağlık ve fitness.
          </h1>
          <p className="mt-2 text-sm font-semibold tracking-[0.06em] text-[#602278] sm:text-base">
            Health and fitness everywhere, for everyone.
          </p>
        </div>

        <div className="mt-6 max-w-2xl border-t border-[#5F207A]/20 pt-6 text-[0.95rem] leading-relaxed text-[#4B1A61] sm:mt-7 sm:text-base">
          <p>
            Yakında geri dönüyoruz. TJAI&apos;ı ve programlarımızı yeniden inşa ediyor, herkes için daha iyi hâle getirmek üzere geliştiriyoruz. Bu sırada diğer projelerimizi inceleyebilirsiniz.
          </p>
          <p className="mt-4 text-[#56206C]/82">
            We&apos;re coming back soon. We&apos;re rebuilding TJAI and our programs, refining them to make them better for everyone. In the meantime, you can explore our other projects.
          </p>
        </div>

        <nav aria-label="Other ARGE projects" className="mt-7 grid w-full max-w-lg gap-3 sm:grid-cols-2">
          <a
            href="https://argefabrika.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-[#531072]/20 bg-[#3F0B62] px-5 text-sm font-semibold tracking-[0.08em] text-[#F9F2FB] shadow-[0_12px_26px_rgba(63,11,98,0.16)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#511177] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B167F]/65 focus-visible:ring-offset-2 focus-visible:ring-offset-[#EEDDF2] active:translate-y-0 active:scale-[0.98]"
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
            className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-[#531072]/20 bg-[#3F0B62] px-5 text-sm font-semibold tracking-[0.08em] text-[#F9F2FB] shadow-[0_12px_26px_rgba(63,11,98,0.16)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#511177] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B167F]/65 focus-visible:ring-offset-2 focus-visible:ring-offset-[#EEDDF2] active:translate-y-0 active:scale-[0.98]"
          >
            <span>ARGE DİJİTAL SHOP</span>
            <svg viewBox="0 0 16 16" aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" fill="none">
              <path d="M3 8H13M9 4L13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </nav>
      </div>
    </main>
  );
}
