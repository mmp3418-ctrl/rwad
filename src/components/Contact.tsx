"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { motion } from "framer-motion";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { PHONES } from "@/data/translations";
import { PhoneNumber } from "@/components/PhoneNumber";

interface FormState {
  fullName: string;
  phone: string;
  service: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  service?: string;
  message?: string;
}

const INITIAL: FormState = {
  fullName: "",
  phone: "",
  service: "",
  message: "",
};

export function Contact() {
  const { t, locale } = useApp();
  const [form, setForm] = useState<FormState>(INITIAL);
  const [errors, setErrors] = useState<FormErrors>({});

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = t.contact.validation.name;
    }
    if (!form.phone.trim() || form.phone.replace(/\D/g, "").length < 8) {
      next.phone = t.contact.validation.phone;
    }
    if (!form.service) {
      next.service = t.contact.validation.service;
    }
    if (!form.message.trim() || form.message.trim().length < 8) {
      next.message = t.contact.validation.message;
    }
    return next;
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const serviceLabel =
      t.services.items.find((item) => item.id === form.service)?.title ?? form.service;

    const text = [
      `*${t.contact.whatsappIntro}*`,
      "",
      `${t.contact.whatsappName}: ${form.fullName.trim()}`,
      `${t.contact.whatsappPhone}: ${form.phone.trim()}`,
      `${t.contact.whatsappService}: ${serviceLabel}`,
      `${t.contact.whatsappMessage}: ${form.message.trim()}`,
    ].join("\n");

    const url = `https://wa.me/${PHONES[0].wa}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contact" className="relative scroll-mt-24 py-20 md:py-28">
      <div className="section-pad">
        <div className="container-max">
          <div className="mb-12 max-w-3xl md:mb-16">
            <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-[color:var(--crimson)] uppercase">
              {t.contact.eyebrow}
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-[color:var(--navy)] dark:text-white md:text-4xl">
              {t.contact.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[color:var(--ink-muted)] md:text-lg">
              {t.contact.description}
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2 lg:gap-10">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-5"
            >
              <h3 className="text-lg font-semibold text-[color:var(--ink)]">
                {t.contact.channelsTitle}
              </h3>

              {PHONES.map((phone) => (
                <div
                  key={phone.tel}
                  className="border border-[color:var(--border)] bg-[color:var(--card-glass)] p-5 shadow-[var(--shadow-soft)] backdrop-blur-sm"
                >
                  <p className="mb-2 text-xs font-medium tracking-wide text-[color:var(--ink-muted)]">
                    {t.contact.phoneLabel}
                  </p>
                  <p className="mb-4 text-xl font-semibold text-[color:var(--navy)] dark:text-white">
                    <PhoneNumber value={phone.display} />
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href={`tel:${phone.tel}`}
                      className="inline-flex items-center gap-2 border border-[color:var(--border)] bg-[color:var(--surface)] px-3.5 py-2 text-sm font-medium text-[color:var(--ink)] transition-colors hover:border-[color:var(--crimson)]"
                    >
                      <Phone size={16} strokeWidth={1.5} />
                      {t.contact.call}
                    </a>
                    <a
                      href={`https://wa.me/${phone.wa}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[color:var(--crimson)] px-3.5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#6f0000]"
                    >
                      <MessageCircle size={16} strokeWidth={1.5} />
                      {t.contact.whatsapp}
                    </a>
                  </div>
                </div>
              ))}

              <div className="flex items-start gap-3 border border-[color:var(--border)] bg-[color:var(--card-glass)] p-5 backdrop-blur-sm">
                <MapPin
                  size={18}
                  strokeWidth={1.5}
                  className="mt-0.5 shrink-0 text-[color:var(--crimson)]"
                />
                <div>
                  <p className="text-xs font-medium tracking-wide text-[color:var(--ink-muted)]">
                    {t.contact.locationLabel}
                  </p>
                  <p className="mt-1 text-base font-semibold text-[color:var(--ink)]">
                    {t.contact.locationValue}
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.form
              onSubmit={onSubmit}
              noValidate
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="border border-[color:var(--border)] bg-[color:var(--card-glass)] p-6 shadow-[var(--shadow-soft)] backdrop-blur-sm md:p-8"
            >
              <h3 className="mb-6 text-lg font-semibold text-[color:var(--ink)]">
                {t.contact.formTitle}
              </h3>

              <div className="space-y-4">
                <Field
                  label={t.contact.fullName}
                  error={errors.fullName}
                  htmlFor="fullName"
                >
                  <input
                    id="fullName"
                    name="fullName"
                    value={form.fullName}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, fullName: e.target.value }))
                    }
                    placeholder={t.contact.fullNamePlaceholder}
                    className="field-input"
                    autoComplete="name"
                  />
                </Field>

                <Field label={t.contact.phone} error={errors.phone} htmlFor="phone">
                  <input
                    id="phone"
                    name="phone"
                    value={form.phone}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, phone: e.target.value }))
                    }
                    placeholder={t.contact.phonePlaceholder}
                    className="field-input"
                    dir="ltr"
                    inputMode="tel"
                    autoComplete="tel"
                  />
                </Field>

                <Field
                  label={t.contact.service}
                  error={errors.service}
                  htmlFor="service"
                >
                  <select
                    id="service"
                    name="service"
                    value={form.service}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, service: e.target.value }))
                    }
                    className="field-input"
                  >
                    <option value="">{t.contact.servicePlaceholder}</option>
                    {t.services.items.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.id} — {item.title}
                      </option>
                    ))}
                  </select>
                </Field>

                <Field
                  label={t.contact.message}
                  error={errors.message}
                  htmlFor="message"
                >
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, message: e.target.value }))
                    }
                    placeholder={t.contact.messagePlaceholder}
                    className="field-input resize-y"
                  />
                </Field>
              </div>

              <button
                type="submit"
                className="mt-6 inline-flex w-full items-center justify-center bg-[color:var(--navy)] px-5 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[color:var(--crimson)]"
              >
                {t.contact.submit}
              </button>

              <p className="mt-3 text-xs text-[color:var(--ink-muted)]">
                {locale === "ar"
                  ? "سيتم فتح واتساب برسالة منسّقة تتضمن بيانات طلبك."
                  : "WhatsApp will open with a formatted message containing your request."}
              </p>
            </motion.form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  htmlFor,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="mb-2 block text-sm font-medium text-[color:var(--ink)]"
      >
        {label}
      </label>
      {children}
      {error ? (
        <p className="mt-1.5 text-xs text-[color:var(--crimson)]" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
