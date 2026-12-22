"use client";

import Link from "next/link";
import { FiArrowRight, FiDownload } from "react-icons/fi";

import { useLanguage } from "@/components/providers/LanguageProvider";
import { getTranslations } from "@/lib/translations";

const CV_PATH = "/cv/Syrine_Elayeb_Resume.pdf";

export default function Hero() {
  const { language } = useLanguage();
  const t = getTranslations(language);

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 py-28">
      <div className="relative mx-auto w-full max-w-5xl text-center">
        <div className="mb-8 flex items-center justify-center gap-2 text-xs font-medium text-muted">
          <span className="h-2 w-2 rounded-full bg-green-500" />
          Open to opportunities
        </div>

        <p className="mb-8 text-xs font-semibold uppercase tracking-[0.25em] text-muted sm:text-sm">
          {t.hero.label}
        </p>

        <div className="relative mx-auto mb-8 flex items-center justify-center">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute select-none whitespace-nowrap text-[clamp(3rem,10vw,9rem)] font-bold uppercase leading-none tracking-[-0.07em] text-foreground/[0.035]"
          >
            SE
          </span>

          <h1 className="relative z-10 text-7xl font-bold leading-[0.9] tracking-[-0.075em] sm:text-8xl lg:text-9xl">
            Syrine
            <br />
            <span className="text-muted">Elayeb.</span>
          </h1>
        </div>

        <p className="mx-auto mt-8 max-w-2xl text-sm leading-8 text-muted sm:text-base">
          {t.hero.description}
        </p>

        <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-muted">
          {t.hero.learning}
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="#projects"
            className="group inline-flex items-center gap-3 rounded-full px-7 py-4 text-sm font-semibold transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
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
            className="group inline-flex items-center gap-3 rounded-full border border-border bg-surface px-7 py-4 text-sm font-medium text-foreground transition-all duration-300 hover:-translate-y-1 hover:border-foreground"
          >
            {t.actions.letsTalk}
            <FiArrowRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>

          <a
            href={CV_PATH}
            download="Syrine_Elayeb_Resume.pdf"
            className="inline-flex items-center gap-2 rounded-full px-5 py-4 text-sm font-medium text-muted transition-all duration-300 hover:-translate-y-1 hover:text-foreground"
          >
            <FiDownload size={17} />
            {t.actions.downloadCV}
          </a>
        </div>
      </div>
    </section>
  );
}
