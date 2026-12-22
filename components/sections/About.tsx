"use client";

import Image from "next/image";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

import { useLanguage } from "@/components/providers/LanguageProvider";
import { getTranslations } from "@/lib/translations";

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/sirineelayeb",
    icon: FaGithub,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/syrine-elayeb-455235243/",
    icon: FaLinkedinIn,
  },
];

export default function About() {
  const { language } = useLanguage();
  const t = getTranslations(language);

  const interests = t.about.facts.interestsValue
    .split("·")
    .map((interest) => interest.trim())
    .filter(Boolean);

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative overflow-hidden border-t border-border py-20 sm:py-28"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
        {/* Description: left on desktop */}
        <div className="animate-slide-left">
          <div className="mb-4 flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-accent" />
            <p className="text-sm font-semibold text-accent">{t.about.label}</p>
          </div>

          <h2
            id="about-title"
            className="text-balance text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl"
          >
            {t.about.title}
          </h2>

          <ol
            aria-label={t.about.facts.interests}
            className="mt-6 flex flex-wrap gap-3"
          >
            {interests.map((interest, index) => (
              <li
                key={interest}
                className="flex items-center gap-2 rounded-xl border border-border bg-surface px-4 py-2.5 transition-colors hover:border-accent hover:bg-surface-hover"
              >
                <span
                  aria-hidden="true"
                  className="text-sm font-bold tabular-nums text-accent"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-sm font-medium text-foreground">
                  {interest}
                </span>
              </li>
            ))}
          </ol>

          <div className="mt-7 max-w-xl space-y-5 text-base leading-8 text-muted sm:text-lg">
            {t.about.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="animate-fade-up"
                style={{ animationDelay: `${(index + 2) * 100}ms` }}
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {socialLinks.map(({ name, href, icon: Icon }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 items-center gap-2 rounded-xl border border-border bg-surface px-5 text-sm font-medium text-foreground transition hover:-translate-y-0.5 hover:border-foreground/30 hover:bg-surface-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <Icon size={18} aria-hidden="true" />
                {name}
              </a>
            ))}
          </div>
        </div>

        {/* Image: right on desktop, on top on mobile */}
        <div className="animate-slide-right order-first mx-auto w-full max-w-sm lg:order-none lg:mr-0">
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-4 translate-y-4 rounded-t-full rounded-b-2xl border border-accent/40"
            />

            <div className="group relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-2xl border border-border bg-surface shadow-xl shadow-black/10">
              <Image
                src="/images/profile/syrine.jpeg"
                alt="Syrine Elayeb, Full Stack Developer"
                fill
                sizes="(max-width: 432px) 100vw, 384px"
                className="object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transform-none"
              />

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-6 pt-20 text-center">
                <p className="text-lg font-semibold text-white">
                  Syrine Elayeb
                </p>
                <p className="text-sm text-white/80">Full Stack Developer</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
