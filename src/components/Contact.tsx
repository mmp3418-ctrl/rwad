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
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Fallback for older browsers
      const ta = document.createElement("textarea");
      ta.value = display;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1800);
    }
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

    const url = `https://wa.me/${form.targetWa}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contact" className="relative scroll-mt-24 py-20 md:py-28">
      <div className="section-pad">
        <div className="container-max">
          <div className="mb-12 max-w-3xl md:mb-16">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#8B0000] uppercase">
              {t.contact.eyebrow}
            </p>
            <h2 className="text-3xl font-black tracking-tight text-[#0B2D5B] dark:text-white md:text-4xl">
              {t.contact.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-700 dark:text-slate-300 md:text-lg">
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
                  className="relative overflow-hidden border border-slate-200/80 bg-white p-5 shadow-lg shadow-slate-900/5 transition-colors hover:border-[#8B0000]/50 dark:border-[#C0C6CC]/20 dark:bg-[#0B192C] dark:shadow-black/40"
                >
                  <div className="metallic-line absolute inset-x-0 top-0 h-0.5" />
                  <p className="mb-2 text-xs font-semibold tracking-wide text-slate-600 dark:text-slate-400">
                    {t.contact.phoneLabel}
                  </p>
                  <p className="mb-4 text-xl font-black text-[#0B2D5B] dark:text-white">
                    <PhoneNumber value={phone.display} />
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href={`tel:${phone.tel}`}
                      className="inline-flex items-center gap-2 border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm font-semibold text-slate-800 transition-colors hover:border-[#0B2D5B] dark:border-[#C0C6CC]/25 dark:bg-[#081222] dark:text-white dark:hover:border-[#C0C6CC]"
                    >
                      <Phone size={15} strokeWidth={1.5} />
                      {t.contact.call}
                    </a>
                    <a
                      href={`https://wa.me/${phone.wa}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#128C7E] px-3.5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#0e6f64]"
                    >
                      <MessageCircle size={15} strokeWidth={1.5} />
                      {t.contact.whatsapp}
                    </a>
                    <button
                      type="button"
                      onClick={() => copyNumber(phone.display, phone.id)}
                      className="inline-flex items-center gap-2 border border-slate-300 bg-white px-3.5 py-2 text-sm font-semibold text-slate-800 transition-colors hover:border-[#8B0000] dark:border-[#C0C6CC]/25 dark:bg-[#081222] dark:text-white"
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

              <div className="flex items-start gap-3 border border-slate-200/80 bg-white p-5 shadow-lg shadow-slate-900/5 dark:border-[#C0C6CC]/20 dark:bg-[#0B192C]">
                <MapPin
                  size={18}
                  strokeWidth={1.5}
                  className="mt-0.5 shrink-0 text-[#8B0000]"
                />
                <div>
                  <p className="text-xs font-semibold tracking-wide text-slate-600 dark:text-slate-400">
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
              className="border border-slate-200/80 bg-white p-6 shadow-lg shadow-slate-900/5 dark:border-[#C0C6CC]/20 dark:bg-[#0B192C] dark:shadow-black/40 md:p-8"
            >
              <h3 className="mb-6 text-lg font-bold text-[#0B2D5B] dark:text-white">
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

                <fieldset>
                  <legend className="mb-2 block text-sm font-semibold text-slate-800 dark:text-slate-200">
                    {t.contact.sendTo}
                  </legend>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {PHONES.map((phone) => (
                      <label
                        key={phone.id}
                        className={`flex cursor-pointer items-center gap-2 border px-3 py-2.5 text-sm transition-colors ${
                          form.targetWa === phone.wa
                            ? "border-[#8B0000] bg-[#8B0000]/5 text-[#0B2D5B] dark:bg-[#8B0000]/15 dark:text-white"
                            : "border-slate-300 text-slate-700 dark:border-[#C0C6CC]/25 dark:text-slate-300"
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
                className="mt-6 inline-flex w-full items-center justify-center bg-[#0B2D5B] px-5 py-3.5 text-sm font-bold text-white transition-colors duration-200 hover:bg-[#8B0000]"
              >
                {t.contact.submit}
              </button>

              <p className="mt-3 text-xs text-slate-600 dark:text-slate-400">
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
        className="mb-2 block text-sm font-semibold text-slate-800 dark:text-slate-200"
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
