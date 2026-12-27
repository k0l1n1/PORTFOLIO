"use client";

import { m } from "framer-motion";
import { ArrowRight, LoaderCircle } from "lucide-react";
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";

import { siteConfig } from "@/config/site";
import { submitContactForm, validateContactForm } from "@/services/contact";
import type {
  ContactField,
  ContactFieldErrors,
  ContactFormStatus,
  ContactFormValues,
} from "@/types/contact";
import { CINEMATIC_EASE } from "@/utils/animation";
import { cn } from "@/utils/cn";

const EMPTY_VALUES: ContactFormValues = { name: "", email: "", message: "" };
const FIELD_ORDER: readonly ContactField[] = ["name", "email", "message"];

type TextFieldElement = HTMLInputElement | HTMLTextAreaElement;

export function ContactForm() {
  const [values, setValues] = useState<ContactFormValues>(EMPTY_VALUES);
  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const [status, setStatus] = useState<ContactFormStatus>("idle");
  const [feedback, setFeedback] = useState("");
  const honeypotRef = useRef<HTMLInputElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    return () => abortRef.current?.abort();
  }, []);

  const handleChange =
    (field: ContactField) =>
    (event: ChangeEvent<TextFieldElement>): void => {
      const { value } = event.target;
      setValues((previous) => ({ ...previous, [field]: value }));
      setErrors((previous) => (previous[field] ? { ...previous, [field]: undefined } : previous));
      if (status === "success" || status === "error") {
        setStatus("idle");
        setFeedback("");
      }
    };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    if (status === "submitting") {
      return;
    }

    const nextErrors = validateContactForm(values, siteConfig.form);
    setErrors(nextErrors);

    const firstInvalidField = FIELD_ORDER.find((field) => nextErrors[field]);
    if (firstInvalidField) {
      setStatus("idle");
      setFeedback("");
      document.getElementById(`cf-${firstInvalidField}`)?.focus();
      return;
    }

    setStatus("submitting");
    setFeedback("");

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    const timeoutId = window.setTimeout(() => controller.abort(), 15000);

    const result = await submitContactForm({
      endpoint: siteConfig.formspreeEndpoint,
      values,
      honeypot: honeypotRef.current?.value ?? "",
      signal: controller.signal,
    });

    window.clearTimeout(timeoutId);
    if (abortRef.current === controller) {
      abortRef.current = null;
    }

    if (result.ok) {
      setValues(EMPTY_VALUES);
      setErrors({});
      setStatus("success");
      setFeedback("Thank you. Your message was sent.");
    } else {
      setErrors(result.fieldErrors ?? {});
      setStatus("error");
      setFeedback(result.message);
    }
  };

  const submitting = status === "submitting";

  return (
    <form
      className="contact-form"
      action={siteConfig.formspreeEndpoint}
      method="POST"
      noValidate
      onSubmit={handleSubmit}
    >
      <m.div
        className="field"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.65, ease: CINEMATIC_EASE, delay: 0.1 }}
      >
        <label htmlFor="cf-name">YOUR NAME</label>
        <input
          id="cf-name"
          type="text"
          name="name"
          placeholder="Name"
          required
          autoComplete="name"
          maxLength={siteConfig.form.nameMaxLength}
          value={values.name}
          onChange={handleChange("name")}
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? "cf-name-error" : undefined}
        />
        {errors.name ? (
          <p className="field-error" id="cf-name-error">
            {errors.name}
          </p>
        ) : null}
      </m.div>

      <m.div
        className="field"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.65, ease: CINEMATIC_EASE, delay: 0.18 }}
      >
        <label htmlFor="cf-email">YOUR EMAIL</label>
        <input
          id="cf-email"
          type="email"
          name="email"
          placeholder="you@email.com"
          required
          autoComplete="email"
          value={values.email}
          onChange={handleChange("email")}
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? "cf-email-error" : undefined}
        />
        {errors.email ? (
          <p className="field-error" id="cf-email-error">
            {errors.email}
          </p>
        ) : null}
      </m.div>

      <m.div
        className="field"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.65, ease: CINEMATIC_EASE, delay: 0.26 }}
      >
        <label htmlFor="cf-message">YOUR MESSAGE</label>
        <textarea
          id="cf-message"
          name="message"
          rows={4}
          placeholder="Tell me about your idea, project or opportunity."
          required
          maxLength={siteConfig.form.messageMaxLength}
          value={values.message}
          onChange={handleChange("message")}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "cf-message-error" : undefined}
        />
        {errors.message ? (
          <p className="field-error" id="cf-message-error">
            {errors.message}
          </p>
        ) : null}
      </m.div>

      {/* Honeypot for bots. Real visitors never see or reach this field. */}
      <div className="honeypot" aria-hidden="true">
        <label htmlFor="cf-gotcha">Leave this field empty</label>
        <input
          ref={honeypotRef}
          id="cf-gotcha"
          type="text"
          name="_gotcha"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <m.button
        className="btn btn-solid btn-wide"
        type="submit"
        disabled={submitting}
        aria-busy={submitting}
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.65, ease: CINEMATIC_EASE, delay: 0.34 }}
      >
        {submitting ? (
          <>
            SENDING <LoaderCircle className="spin" aria-hidden="true" />
          </>
        ) : (
          <>
            SEND MESSAGE <ArrowRight aria-hidden="true" />
          </>
        )}
      </m.button>

      <p
        className={cn(
          "form-status",
          status === "success" && "is-success",
          status === "error" && "is-error",
        )}
        role="status"
        aria-live="polite"
      >
        {feedback}
      </p>
    </form>
  );
}
