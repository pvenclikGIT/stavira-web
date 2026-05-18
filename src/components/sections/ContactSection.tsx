"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Phone, Mail, MapPin, Clock, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { contactFormSchema, SERVICE_TYPES, type ContactFormData } from "@/lib/validations";
import { siteConfig } from "@/lib/config";
import { formatPhoneHref, formatEmailHref, cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";

const contactDetails = [
  {
    icon: Phone,
    label: "Telefon",
    value: siteConfig.phone,
    href: formatPhoneHref(siteConfig.phone),
  },
  {
    icon: Mail,
    label: "E-mail",
    value: siteConfig.email,
    href: formatEmailHref(siteConfig.email),
  },
  {
    icon: MapPin,
    label: "Oblast působení",
    value: siteConfig.address.region,
    href: null,
  },
  {
    icon: Clock,
    label: "Pracovní doba",
    value: siteConfig.openingHours,
    href: null,
  },
];

type FormStatus = "idle" | "submitting" | "success" | "error";

export function ContactSection() {
  const [status, setStatus] = useState<FormStatus>("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error("Server error");
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <section
      id="kontakt"
      aria-labelledby="contact-heading"
      className="bg-ink section-py"
    >
      <div className="container-site">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left — info */}
          <div>
            <Reveal>
              <p className="eyebrow text-accent-light mb-3">
                Kontakt
              </p>
            </Reveal>
            <Reveal delay={80}>
              <h2
                id="contact-heading"
                className="font-serif text-display-lg text-white text-balance"
              >
                Pojďme to{" "}
                <em className="text-accent not-italic">probrat spolu</em>
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="mt-4 text-white/55 leading-relaxed max-w-sm">
                Poptejte nás. Ozveme se do 24 hodin a domluvíme nezávaznou
                prohlídku — zdarma a bez závazků.
              </p>
            </Reveal>

            {/* Contact rows */}
            <div className="mt-9 space-y-3">
              {contactDetails.map(({ icon: Icon, label, value, href }, i) => (
                <Reveal key={label} delay={160 + i * 60}>
                  <div className="flex items-start gap-4 p-4 rounded-xl bg-white/6 hover:bg-white/10 transition-colors">
                    <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center shrink-0">
                      <Icon size={16} className="text-white" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.08em] text-white/40 mb-0.5">
                        {label}
                      </p>
                      {href ? (
                        <a
                          href={href}
                          className="text-sm font-medium text-white hover:text-accent transition-colors"
                        >
                          {value}
                        </a>
                      ) : (
                        <p className="text-sm font-medium text-white">{value}</p>
                      )}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Right — form */}
          <Reveal delay={160} direction="right">
            <div className="bg-sand-50 rounded-3xl p-7 sm:p-9">
              {status === "success" ? (
                <div className="flex flex-col items-center text-center gap-4 py-8">
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
                    <CheckCircle size={32} className="text-green-600" />
                  </div>
                  <h3 className="font-serif text-2xl text-ink">Odesláno!</h3>
                  <p className="text-ink-muted text-sm max-w-xs">
                    Děkujeme za vaši poptávku. Ozveme se vám do 24 hodin.
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="mt-2 text-sm text-accent hover:underline"
                  >
                    Odeslat další poptávku
                  </button>
                </div>
              ) : (
                <>
                  <h3 className="font-serif text-2xl text-ink mb-6">
                    Poptávkový formulář
                  </h3>

                  {status === "error" && (
                    <div className="mb-5 flex items-start gap-3 p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700">
                      <AlertCircle size={16} className="mt-0.5 shrink-0" />
                      <span>
                        Nepodařilo se odeslat formulář. Prosím zkuste to znovu
                        nebo nás kontaktujte telefonicky.
                      </span>
                    </div>
                  )}

                  <form
                    onSubmit={handleSubmit(onSubmit)}
                    noValidate
                    className="space-y-4"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Name */}
                      <div>
                        <label htmlFor="name" className="form-label">
                          Jméno a příjmení *
                        </label>
                        <input
                          id="name"
                          type="text"
                          autoComplete="name"
                          placeholder="Jan Novák"
                          className={cn(
                            "form-input",
                            errors.name && "border-red-400 focus:border-red-500",
                          )}
                          {...register("name")}
                        />
                        {errors.name && (
                          <p className="mt-1 text-xs text-red-600" role="alert">
                            {errors.name.message}
                          </p>
                        )}
                      </div>

                      {/* Phone */}
                      <div>
                        <label htmlFor="phone" className="form-label">
                          Telefon *
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          autoComplete="tel"
                          placeholder="+420 600 000 000"
                          className={cn(
                            "form-input",
                            errors.phone && "border-red-400 focus:border-red-500",
                          )}
                          {...register("phone")}
                        />
                        {errors.phone && (
                          <p className="mt-1 text-xs text-red-600" role="alert">
                            {errors.phone.message}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Email */}
                    <div>
                      <label htmlFor="email" className="form-label">
                        E-mail *
                      </label>
                      <input
                        id="email"
                        type="email"
                        autoComplete="email"
                        placeholder="jan@email.cz"
                        className={cn(
                          "form-input",
                          errors.email && "border-red-400 focus:border-red-500",
                        )}
                        {...register("email")}
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-600" role="alert">
                          {errors.email.message}
                        </p>
                      )}
                    </div>

                    {/* Service type */}
                    <div>
                      <label htmlFor="serviceType" className="form-label">
                        Typ prací *
                      </label>
                      <select
                        id="serviceType"
                        className={cn(
                          "form-input",
                          errors.serviceType && "border-red-400",
                        )}
                        {...register("serviceType")}
                      >
                        <option value="">Vyberte typ prací...</option>
                        {SERVICE_TYPES.map((type) => (
                          <option key={type.value} value={type.label}>
                            {type.label}
                          </option>
                        ))}
                      </select>
                      {errors.serviceType && (
                        <p className="mt-1 text-xs text-red-600" role="alert">
                          {errors.serviceType.message}
                        </p>
                      )}
                    </div>

                    {/* Description */}
                    <div>
                      <label htmlFor="description" className="form-label">
                        Popis projektu *
                      </label>
                      <textarea
                        id="description"
                        rows={4}
                        placeholder="Krátce popište co potřebujete — rozsah, lokalita, orientační termín..."
                        className={cn(
                          "form-input resize-none",
                          errors.description && "border-red-400",
                        )}
                        {...register("description")}
                      />
                      {errors.description && (
                        <p className="mt-1 text-xs text-red-600" role="alert">
                          {errors.description.message}
                        </p>
                      )}
                    </div>

                    {/* Consent */}
                    <div className="flex items-start gap-3">
                      <input
                        id="consent"
                        type="checkbox"
                        className="mt-0.5 w-4 h-4 rounded border-sand-300 text-accent focus:ring-accent"
                        {...register("consent")}
                      />
                      <label htmlFor="consent" className="text-xs text-ink-muted leading-relaxed">
                        Souhlasím se zpracováním osobních údajů pro účely
                        odpovědi na poptávku dle{" "}
                        <a
                          href="/zasady-ochrany-soukromi"
                          className="text-accent hover:underline"
                        >
                          zásad ochrany soukromí
                        </a>
                        .
                      </label>
                    </div>
                    {errors.consent && (
                      <p className="text-xs text-red-600 -mt-2" role="alert">
                        {errors.consent.message}
                      </p>
                    )}

                    {/* Submit */}
                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="btn-primary w-full justify-center py-4 text-base mt-2"
                    >
                      {status === "submitting" ? (
                        <>
                          <Loader2 size={16} className="animate-spin" />
                          Odesílám...
                        </>
                      ) : (
                        "Odeslat poptávku →"
                      )}
                    </button>
                  </form>
                </>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
