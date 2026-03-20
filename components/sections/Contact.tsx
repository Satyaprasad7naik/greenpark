"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, MapPin, Phone, Timer } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { useForm } from "react-hook-form";
import Turnstile from "react-turnstile";
import FormField from "@/components/ui/FormField";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import { contactSchema, type ContactFormData } from "@/lib/validations/contact";

type SubmitState = "idle" | "loading" | "success" | "error";

const inputClassName =
  "w-full rounded-xl border border-[var(--color-mist-grey)]/35 bg-[rgba(245,239,230,0.06)] px-4 py-3 text-sm text-[var(--color-warm-cream)] outline-none transition-colors placeholder:text-[var(--color-ash-grey)]/70 focus:border-[var(--color-brass)]";

export default function Contact() {
  const [turnstileToken, setTurnstileToken] = useState<string>("");
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [submitMessage, setSubmitMessage] = useState<string>("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      visitDate: "",
      partySize: 2,
      message: "",
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    setSubmitState("loading");
    setSubmitMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...values,
          turnstileToken,
        }),
      });

      const result = (await response.json()) as {
        success: boolean;
        message?: string;
        errors?: Record<string, string[]>;
      };

      if (!response.ok || !result.success) {
        setSubmitState("error");
        setSubmitMessage(result.message || "We could not submit your request. Please try again.");
        return;
      }

      setSubmitState("success");
      setSubmitMessage("Your inquiry has been received. Our reservations team will contact you shortly.");
    } catch {
      setSubmitState("error");
      setSubmitMessage("Network issue detected. Please retry in a moment.");
    }
  });

  return (
    <section id="reserve" className="bg-[var(--color-charcoal)] py-[var(--space-section-lg)]">
      <div className="mx-auto grid w-full max-w-[1200px] gap-8 px-5 md:grid-cols-[1fr_1.1fr] md:px-8">
        <aside className="space-y-7 rounded-3xl border border-[var(--color-mist-grey)]/18 bg-[rgba(15,26,46,0.28)] p-7 md:p-8">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-brass)]">CONTACT</p>
            <h2 className="mt-3 font-[var(--font-display)] text-[clamp(2rem,4vw,3.2rem)] font-light leading-[1.1] text-[var(--color-warm-cream)]">
              Reserve Your Table
            </h2>
            <p className="mt-3 text-sm leading-7 text-[color:rgba(245,239,230,0.82)]">
              Tell us your preferred date and dining details. We curate each reservation with the same care as our
              seasonal menu.
            </p>
          </div>

          <div className="space-y-4 text-sm text-[var(--color-warm-cream)]/90">
            <p className="flex items-start gap-3">
              <MapPin size={18} className="mt-0.5 text-[var(--color-brass)]" />
              18 Temple Courtyard Road, Bengaluru, Karnataka 560001
            </p>
            <p className="flex items-start gap-3">
              <Timer size={18} className="mt-0.5 text-[var(--color-brass)]" />
              Daily: 7:00 AM - 11:00 PM
            </p>
            <p className="flex items-start gap-3">
              <Phone size={18} className="mt-0.5 text-[var(--color-brass)]" />
              +91 80 2244 1924
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[var(--color-mist-grey)]/20">
            <iframe
              title="Green Park location"
              src="https://maps.google.com/maps?q=Bengaluru%20India&t=&z=13&ie=UTF8&iwloc=&output=embed"
              className="h-64 w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </aside>

        <motion.div layout className="rounded-3xl border border-[var(--color-mist-grey)]/18 bg-[rgba(26,46,31,0.35)] p-7 md:p-8">
          <AnimatePresence mode="wait">
            {submitState === "success" ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                className="flex min-h-[520px] flex-col items-center justify-center text-center"
              >
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 260, damping: 16 }}
                  className="rounded-full bg-[rgba(61,122,74,0.24)] p-4 text-[var(--color-success)]"
                >
                  <CheckCircle2 size={42} />
                </motion.div>
                <h3 className="mt-5 font-[var(--font-display)] text-4xl font-light text-[var(--color-warm-cream)]">
                  Inquiry Received
                </h3>
                <p className="mt-3 max-w-[42ch] text-sm leading-7 text-[color:rgba(245,239,230,0.82)]">{submitMessage}</p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                onSubmit={onSubmit}
                className="space-y-5"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <FormField id="name" label="Name" error={errors.name?.message}>
                    <input id="name" {...register("name")} className={inputClassName} placeholder="Your full name" />
                  </FormField>

                  <FormField id="email" label="Email" error={errors.email?.message}>
                    <input id="email" type="email" {...register("email")} className={inputClassName} placeholder="you@example.com" />
                  </FormField>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <FormField id="phone" label="Phone (Optional)" error={errors.phone?.message}>
                    <input id="phone" {...register("phone")} className={inputClassName} placeholder="+91 ..." />
                  </FormField>

                  <FormField id="visitDate" label="Date of Visit" error={errors.visitDate?.message}>
                    <input id="visitDate" type="date" {...register("visitDate")} className={inputClassName} />
                  </FormField>
                </div>

                <FormField id="partySize" label="Party Size" error={errors.partySize?.message}>
                  <select
                    id="partySize"
                    {...register("partySize", { valueAsNumber: true })}
                    className={inputClassName}
                    defaultValue={2}
                  >
                    {Array.from({ length: 20 }, (_, index) => index + 1).map((size) => (
                      <option key={size} value={size} className="bg-[var(--color-charcoal)] text-[var(--color-warm-cream)]">
                        {size} {size === 1 ? "Guest" : "Guests"}
                      </option>
                    ))}
                  </select>
                </FormField>

                <FormField id="message" label="Special Requests (Optional)" error={errors.message?.message}>
                  <textarea
                    id="message"
                    {...register("message")}
                    className={`${inputClassName} min-h-32 resize-y`}
                    placeholder="Dietary notes, celebration details, seating preference..."
                  />
                </FormField>

                <div className="rounded-xl border border-[var(--color-mist-grey)]/20 bg-[rgba(15,26,46,0.28)] p-3">
                  <Turnstile
                    sitekey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "1x00000000000000000000AA"}
                    onVerify={setTurnstileToken}
                    onExpire={() => setTurnstileToken("")}
                    theme="dark"
                    size="normal"
                  />
                </div>

                {submitState === "error" && submitMessage ? (
                  <p className="rounded-xl border border-[rgba(138,48,48,0.5)] bg-[rgba(138,48,48,0.14)] px-4 py-3 text-sm text-[#f6cece]">
                    {submitMessage}
                  </p>
                ) : null}

                <div className="flex items-center gap-3">
                  <button
                    type="submit"
                    disabled={submitState === "loading"}
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--color-brass)] px-7 py-3 text-xs uppercase tracking-[0.16em] text-[var(--color-charcoal)] transition-colors hover:bg-[var(--color-brass-light)] disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {submitState === "loading" ? <LoadingSpinner /> : null}
                    {submitState === "loading" ? "Sending" : "Request Reservation"}
                  </button>

                  {submitState === "error" ? (
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitState("idle");
                        setSubmitMessage("");
                      }}
                      className="rounded-full border border-[var(--color-mist-grey)]/40 px-5 py-3 text-xs uppercase tracking-[0.16em] text-[var(--color-warm-cream)]"
                    >
                      Retry
                    </button>
                  ) : null}
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
