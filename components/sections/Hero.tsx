"use client";

import Link from "next/link";
import { FiArrowRight, FiDownload } from "react-icons/fi";

import AnimatedText from "@/components/ui/AnimatedText";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { getTranslations } from "@/lib/translations";

const CV_PATH = "/cv/Syrine_Elayeb_Resume.pdf";

export default function Hero() {
  const { language } = useLanguage();
  const t = getTranslations(language);

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden">
      <div className="mx-auto w-full max-w-7xl px-6 pb-12 pt-28 lg:px-10">
        <div className="relative">
          <div className="mb-16 flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-muted">
              Portfolio — 2026
            </span>

            <span className="flex items-center gap-2 text-xs text-muted">
              <span className="h-2 w-2 rounded-full bg-green-500" />
              Open to opportunities
            </span>
          </div>

          <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.4fr_1fr] lg:gap-10">
            <div className="order-2 animate-fade-up lg:order-1">
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-muted">
                {t.hero.greeting}
              </p>

              <div className="min-h-16 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                <AnimatedText
                  texts={t.hero.roles}
                  delay={400}
                  speed={70}
                  pause={1800}
                />
              </div>

              <p className="mt-6 max-w-sm text-sm leading-8 text-muted sm:text-base">
                {t.hero.description}
              </p>

              <p className="mt-6 max-w-sm border-l-2 border-border pl-4 text-xs leading-7 text-muted">
                {t.hero.learning}
              </p>
            </div>

            <div className="order-1 animate-fade-up text-center lg:order-2">
              <span
                aria-hidden="true"
                className="mb-[-20px] block text-7xl font-bold tracking-tighter text-foreground/[0.04] sm:text-9xl"
              >
                SE
              </span>

              <h1 className="relative text-7xl font-bold leading-[0.9] tracking-[-0.075em] sm:text-8xl xl:text-9xl">
                Syrine
                <br />
                <span className="text-muted">Elayeb.</span>
              </h1>

              <div className="mx-auto mt-8 h-px w-16 bg-foreground/30" />

              <p className="mt-5 text-[10px] font-medium uppercase tracking-[0.3em] text-muted sm:text-xs">
                Developer · Creator · Learner
              </p>
            </div>

            <div className="order-3 flex flex-col gap-3 animate-fade-up lg:items-end">
              <Link
                href="#projects"
                className="group flex w-full max-w-56 items-center justify-between rounded-full px-6 py-4 text-sm font-semibold transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                style={{
                  backgroundColor: "var(--accent)",
                  color: "var(--background)",
                }}
              >
                {t.actions.viewWork}

                <FiArrowRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="#contact"
                className="group flex w-full max-w-56 items-center justify-between rounded-full border border-border bg-surface px-6 py-4 text-sm font-medium text-foreground transition-all duration-300 hover:-translate-y-1 hover:border-foreground"
              >
                {t.actions.letsTalk}

                <FiArrowRight
                  size={17}
                  className="opacity-50 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100"
                />
              </Link>

              <a
                href={CV_PATH}
                download="Syrine_Elayeb_Resume.pdf"
                className="group flex w-full max-w-56 items-center justify-between rounded-full px-6 py-4 text-sm font-medium text-muted transition-all duration-300 hover:-translate-y-1 hover:bg-surface-hover hover:text-foreground"
              >
                {t.actions.downloadCV}

                <FiDownload
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-y-1"
                />
              </a>
            </div>
          </div>

          <div className="mt-24 flex flex-col gap-5 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold tracking-widest text-foreground">
                SE.
              </span>

              <span className="text-xs text-muted">
                Building · Learning · Creating
              </span>
            </div>

            <span className="text-xs text-muted">
              Full Stack Development · AI · IoT
            </span>
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 top-1/4 -z-10 h-[550px] w-[550px] rounded-full bg-foreground/[0.035] blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-48 -z-10 h-[450px] w-[450px] rounded-full bg-foreground/[0.025] blur-3xl"
      />
    </section>
  );
}
