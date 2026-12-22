"use client";

import { useState } from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { getTranslations } from "@/lib/translations";

const EMAIL = "syrine.elayeb21@gmail.com";

const formCopy = {
  en: {
    response: "I respond within 24 hours",
    formTitle: "Send me a message",
    name: "Your name",
    email: "Your email",
    subject: "Subject",
    message: "Your message",
    send: "Send message",
    sending: "Sending...",
    sent: "Message sent successfully!",
    error: "Message not sent. Please email me directly.",
  },
  fr: {
    response: "Je réponds sous 24 heures",
    formTitle: "Envoyez-moi un message",
    name: "Votre nom",
    email: "Votre e-mail",
    subject: "Objet",
    message: "Votre message",
    send: "Envoyer le message",
    sending: "Envoi...",
    sent: "Message envoyé avec succès !",
    error: "Échec de l'envoi. Contactez-moi par e-mail.",
  },
};

const inputClass =
  "mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground outline-none focus:border-violet focus:ring-0 placeholder:text-muted/60";
export default function Contact() {
  const { language } = useLanguage();
  const t = getTranslations(language);
  const f = formCopy[language === "FR" ? "fr" : "en"];

  const [status, setStatus] = useState("");

  const contacts = [
    { label: t.contact.email, value: EMAIL, href: `mailto:${EMAIL}` },
    {
      label: t.contact.whatsapp,
      value: t.contact.messageMe,
      href: "https://wa.me/21650778952",
    },
    {
      label: t.contact.github,
      value: "sirineelayeb",
      href: "https://github.com/sirineelayeb",
    },
    {
      label: t.contact.linkedin,
      value: "Syrine Elayeb",
      href: "https://www.linkedin.com/in/syrine-elayeb-455235243/",
    },
  ];

  const handleSubmit = async (e: {
    preventDefault: () => void;
    currentTarget: HTMLFormElement;
  }) => {
    e.preventDefault();
    setStatus("sending");

    const form = e.currentTarget;
    const data = new FormData(form);
    data.append("access_key", process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
      });

      const result = await response.json();

      if (!result.success) throw new Error();

      e.currentTarget.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-border bg-background py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <p className="mb-6 text-base font-medium text-accent">
            {t.contact.label}
          </p>

          <h2 className="text-balance text-5xl font-extrabold">
            {t.contact.title}
            <span className="gradient-text block">
              {t.contact.titleHighlight}
            </span>
          </h2>
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-2">
          <div>
            <p className="inline-block rounded-full border border-border bg-surface px-4 py-2 text-sm font-semibold">
              {f.response}
            </p>

            <p className="mt-4 text-sm text-muted">{t.contact.availability}</p>

            <h3 className="mt-8 text-2xl font-semibold">
              {t.contact.opportunityTitle}
            </h3>

            <p className="mt-4 leading-7 text-muted">
              {t.contact.opportunityDescription}
            </p>

            <p className="mt-4 text-sm leading-6 text-muted">
              {t.contact.opportunityDescriptionSecond}
            </p>

            <div className="mt-8 space-y-3">
              {contacts.map((contact) => (
                <a
                  key={contact.href}
                  href={contact.href}
                  target={
                    contact.href.startsWith("http") ? "_blank" : undefined
                  }
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-4 rounded-full border border-border bg-surface px-6 py-4 transition hover:border-violet hover:shadow-lg"
                >
                  <span className="text-sm text-muted">{contact.label}</span>

                  <span className="break-all font-medium hover:text-violet">
                    {contact.value} ↗
                  </span>
                </a>
              ))}
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-border bg-surface p-6 sm:p-10"
          >
            <h3 className="text-2xl font-semibold">{f.formTitle}</h3>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <label className="text-sm font-medium">
                {f.name}
                <input
                  name="name"
                  type="text"
                  placeholder={language === "FR" ? "Votre nom" : "Your name"}
                  required
                  className={inputClass}
                />
              </label>

              <label className="text-sm font-medium">
                {f.email}
                <input
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  required
                  className={inputClass}
                />
              </label>

              <label className="text-sm font-medium sm:col-span-2">
                {f.subject}
                <input
                  name="subject"
                  type="text"
                  placeholder={
                    language === "FR" ? "Offre d'emploi" : "Job opportunity"
                  }
                  required
                  className={inputClass}
                />
              </label>

              <label className="text-sm font-medium sm:col-span-2">
                {f.message}
                <textarea
                  name="message"
                  rows={5}
                  placeholder={
                    language === "FR"
                      ? "Parlez-moi de votre projet ou du poste..."
                      : "Tell me about your project or role..."
                  }
                  required
                  className={`${inputClass} resize-y`}
                />
              </label>
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="mt-6 w-full rounded-xl bg-foreground px-6 py-4 font-semibold text-background transition hover:bg-accent-hover disabled:opacity-60"
            >
              {status === "sending" ? f.sending : f.send}
            </button>

            {status === "sent" && (
              <p className="mt-3 text-center text-sm text-green-600">
                {f.sent}
              </p>
            )}

            {status === "error" && (
              <p className="mt-3 text-center text-sm text-red-500">{f.error}</p>
            )}
          </form>
        </div>

        <p className="mx-auto mt-12 max-w-2xl text-center text-sm leading-6 text-muted">
          {t.contact.bottomStatement}{" "}
          <span className="font-medium text-foreground">
            {t.contact.bottomHighlight}
          </span>
        </p>
      </div>
    </section>
  );
}
