"use client";

import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, MapPin, MessageCircle, Phone } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { PHONES } from "@/data/translations";
import { PhoneNumber } from "@/components/PhoneNumber";

interface FormState {
  fullName: string;
  phone: string;
  service: string;
  message: string;
  targetWa: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  service?: string;
  message?: string;
}

export function Contact() {
  const { t, selectedService, setSelectedService } = useApp();
  const [form, setForm] = useState<FormState>({
    fullName: "",
    phone: "",
    service: "",
    message: "",
    targetWa: PHONES[0].wa,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    if (selectedService) {
      setForm((prev) => ({ ...prev, service: selectedService }));
    }
  }, [selectedService]);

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

  const copyNumber = async (display: string, id: string) => {
    try {
      await navigator.clipboard.writeText(display);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = display;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopiedId(id);
    window.setTimeout(() => setCopiedId(null), 1800);
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const serviceLabel =
      t.services.items.find((item) => item.id === form.service)?.title ??
      form.service;

    const text = [
      `*${t.contact.whatsappIntro}*`,
      "",
      `${t.contact.whatsappName}: ${form.fullName.trim()}`,
      `${t.contact.whatsappPhone}: ${form.phone.trim()}`,
      `${t.contact.whatsappService}: ${serviceLabel}`,
      `${t.contact.whatsappMessage}: ${form.message.trim()}`,
    ].join("\n");

    window.open(
      `https://wa.me/${form.targetWa}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  return (
    <section
      id="contact"
      className="relative scroll-mt-24 overflow-hidden bg-[#F4F6F9] py-20 dark:bg-[#050C18] md:py-28"
    >
      <div className="ambient-glow absolute inset-0" aria-hidden />
      <div className="blueprint-grid absolute inset-0" aria-hidden />

      <div className="section-pad relative">
        <div className="container-max">
          <div className="mb-12 max-w-3xl md:mb-16">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#8B0000] uppercase">
              {t.contact.eyebrow}
            </p>
            <h2 className="text-3xl font-black tracking-tight text-[#0B2D5B] dark:text-white md:text-4xl">
              {t.contact.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#1E293B] dark:text-[#E2E8F0] md:text-lg">
              {t.contact.description}
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2 lg:gap-10">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-4"
            >
              <h3 className="text-lg font-bold text-[#0B2D5B] dark:text-white">
                {t.contact.channelsTitle}
              </h3>

              {PHONES.map((phone) => (
                <div
                  key={phone.id}
                  className="shimmer-card relative overflow-hidden border border-[#D8DEE8] bg-white p-5 shadow-lg shadow-slate-900/5 transition-all duration-300 hover:-translate-y-1 hover:border-[#8B0000]/55 dark:border-[#C0C6CC]/20 dark:bg-[#0A1628] dark:shadow-black/40"
                >
                  <div className="metallic-line absolute inset-x-0 top-0 h-0.5" />
                  <p className="relative z-[1] mb-2 text-xs font-semibold tracking-wide text-[#334155] dark:text-[#CBD5E1]">
                    {t.contact.phoneLabel}
                  </p>
                  <p className="relative z-[1] mb-4 text-xl font-black text-[#0B2D5B] dark:text-white">
                    <PhoneNumber value={phone.display} />
                  </p>
                  <div className="relative z-[1] flex flex-wrap gap-2">
                    <a
                      href={`tel:${phone.tel}`}
                      className="inline-flex items-center gap-2 border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2 text-sm font-semibold text-[#0F172A] transition-all hover:-translate-y-0.5 hover:border-[#0B2D5B] dark:border-[#C0C6CC]/30 dark:bg-[#081222] dark:text-white dark:hover:border-[#C0C6CC]"
                    >
                      <Phone size={15} strokeWidth={1.5} />
                      {t.contact.call}
                    </a>
                    <a
                      href={`https://wa.me/${phone.wa}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#128C7E] px-3.5 py-2 text-sm font-semibold text-white shadow-md shadow-[#128C7E]/25 transition-all hover:-translate-y-0.5 hover:bg-[#0e6f64]"
                    >
                      <MessageCircle size={15} strokeWidth={1.5} />
                      {t.contact.whatsapp}
                    </a>
                    <button
                      type="button"
                      onClick={() => copyNumber(phone.display, phone.id)}
                      className="inline-flex items-center gap-2 border border-[#CBD5E1] bg-white px-3.5 py-2 text-sm font-semibold text-[#0F172A] transition-all hover:-translate-y-0.5 hover:border-[#8B0000] dark:border-[#C0C6CC]/30 dark:bg-[#081222] dark:text-white"
                    >
                      {copiedId === phone.id ? (
                        <Check size={15} strokeWidth={1.5} className="text-[#128C7E]" />
                      ) : (
                        <Copy size={15} strokeWidth={1.5} />
                      )}
                      {copiedId === phone.id ? t.contact.copied : t.contact.copy}
                    </button>
                  </div>
                </div>
              ))}

              <AnimatePresence>
                {copiedId && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    className="fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 border border-[#C0C6CC]/30 bg-[#0B2D5B] px-4 py-2.5 text-sm font-semibold text-white shadow-xl"
                  >
                    {t.contact.copied}
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="flex items-start gap-3 border border-[#D8DEE8] bg-white p-5 shadow-lg shadow-slate-900/5 dark:border-[#C0C6CC]/20 dark:bg-[#0A1628]">
                <MapPin
                  size={18}
                  strokeWidth={1.5}
                  className="mt-0.5 shrink-0 text-[#8B0000]"
                />
                <div>
                  <p className="text-xs font-semibold tracking-wide text-[#334155] dark:text-[#CBD5E1]">
                    {t.contact.locationLabel}
                  </p>
                  <p className="mt-1 text-base font-bold text-[#0B2D5B] dark:text-white">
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
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="shimmer-card border border-[#D8DEE8] bg-white p-6 shadow-lg shadow-slate-900/5 dark:border-[#C0C6CC]/20 dark:bg-[#0A1628] dark:shadow-black/40 md:p-8"
            >
              <h3 className="relative z-[1] mb-6 text-lg font-bold text-[#0B2D5B] dark:text-white">
                {t.contact.formTitle}
              </h3>

              <div className="relative z-[1] space-y-4">
                <Field label={t.contact.fullName} error={errors.fullName} htmlFor="fullName">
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

                <Field label={t.contact.service} error={errors.service} htmlFor="service">
                  <select
                    id="service"
                    name="service"
                    value={form.service}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, service: e.target.value }));
                      setSelectedService(e.target.value);
                    }}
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

                <Field label={t.contact.message} error={errors.message} htmlFor="message">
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

                <fieldset>
                  <legend className="mb-2 block text-sm font-semibold text-[#0F172A] dark:text-[#E2E8F0]">
                    {t.contact.sendTo}
                  </legend>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {PHONES.map((phone) => (
                      <label
                        key={phone.id}
                        className={`flex cursor-pointer items-center gap-2 border px-3 py-2.5 text-sm transition-all ${
                          form.targetWa === phone.wa
                            ? "border-[#8B0000] bg-[#8B0000]/8 text-[#0B2D5B] dark:bg-[#8B0000]/20 dark:text-white"
                            : "border-[#CBD5E1] bg-white text-[#1E293B] dark:border-[#C0C6CC]/25 dark:bg-[#081222] dark:text-[#E2E8F0]"
                        }`}
                      >
                        <input
                          type="radio"
                          name="targetWa"
                          value={phone.wa}
                          checked={form.targetWa === phone.wa}
                          onChange={() =>
                            setForm((prev) => ({ ...prev, targetWa: phone.wa }))
                          }
                          className="accent-[#8B0000]"
                        />
                        <PhoneNumber value={phone.display} className="font-semibold" />
                      </label>
                    ))}
                  </div>
                </fieldset>
              </div>

              <button
                type="submit"
                className="relative z-[1] mt-6 inline-flex w-full items-center justify-center bg-[#0B2D5B] px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#0B2D5B]/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#8B0000] hover:shadow-[#8B0000]/30"
              >
                {t.contact.submit}
              </button>

              <p className="relative z-[1] mt-3 text-xs text-[#334155] dark:text-[#CBD5E1]">
                {t.contact.formHint}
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
        className="mb-2 block text-sm font-semibold text-[#0F172A] dark:text-[#E2E8F0]"
      >
        {label}
      </label>
      {children}
      {error ? (
        <p className="mt-1.5 text-xs font-medium text-[#8B0000]" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
