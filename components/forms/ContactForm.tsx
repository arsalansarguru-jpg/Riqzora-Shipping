"use client";

import { useState } from "react";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { contactSchema } from "@/lib/validation/enquiry";

export function ContactForm() {
  const [form, setForm] = useState({
    fullName: "",
    companyName: "",
    email: "",
    subject: "",
    message: "",
    website: "",
  });

  const [errors, setErrors] = useState<Record<string, string[]>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [reference, setReference] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const parsed = contactSchema.safeParse(form);
    if (!parsed.success) {
      setErrors(parsed.error.flatten().fieldErrors);
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "contact", ...parsed.data }),
      });

      const data = (await response.json()) as {
        error?: string;
        referenceNumber?: string;
      };

      if (!response.ok) {
        setSubmitError(data.error || "Unable to send message at this time.");
        return;
      }

      setReference(data.referenceNumber || "RQZ-MESSAGE");
    } catch {
      setSubmitError("Network error. Please email assist@riqzorashipping.com.");
    } finally {
      setSubmitting(false);
    }
  };

  if (reference) {
    return (
      <div className="rounded-sm border border-[#C7A66B]/40 bg-[#0d2033] p-8 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-[#C7A66B]" />
        <h3 className="mt-4 font-heading text-xl font-semibold text-[#F4F5F6]">
          Message Received
        </h3>
        <p className="mt-2 text-sm text-[#8793A0]">
          Reference: <span className="text-[#C7A66B]">{reference}</span>
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 rounded-sm border border-[#17334A] bg-[#0b1f31] p-6 sm:p-8"
    >
      <input
        type="text"
        name="website"
        value={form.website}
        onChange={handleChange}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      {submitError && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-sm border border-red-500/40 bg-red-950/35 p-4 text-sm text-red-200"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
          <span>{submitError}</span>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-fullName"
            className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#F4F5F6]/85"
          >
            Full Name *
          </label>
          <input
            id="contact-fullName"
            name="fullName"
            value={form.fullName}
            onChange={handleChange}
            className="mt-2 w-full rounded-sm border border-[#17334A] bg-[#091827] px-4 py-3 text-sm text-[#F4F5F6] focus:border-[#C7A66B] focus:outline-none"
          />
          {errors.fullName?.[0] && (
            <p className="mt-1 text-xs text-red-400">{errors.fullName[0]}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-companyName"
            className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#F4F5F6]/85"
          >
            Company Name
          </label>
          <input
            id="contact-companyName"
            name="companyName"
            value={form.companyName}
            onChange={handleChange}
            className="mt-2 w-full rounded-sm border border-[#17334A] bg-[#091827] px-4 py-3 text-sm text-[#F4F5F6] focus:border-[#C7A66B] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-email"
          className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#F4F5F6]/85"
        >
          Business Email *
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          className="mt-2 w-full rounded-sm border border-[#17334A] bg-[#091827] px-4 py-3 text-sm text-[#F4F5F6] focus:border-[#C7A66B] focus:outline-none"
        />
        {errors.email?.[0] && (
          <p className="mt-1 text-xs text-red-400">{errors.email[0]}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="contact-subject"
          className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#F4F5F6]/85"
        >
          Subject *
        </label>
        <input
          id="contact-subject"
          name="subject"
          value={form.subject}
          onChange={handleChange}
          className="mt-2 w-full rounded-sm border border-[#17334A] bg-[#091827] px-4 py-3 text-sm text-[#F4F5F6] focus:border-[#C7A66B] focus:outline-none"
        />
        {errors.subject?.[0] && (
          <p className="mt-1 text-xs text-red-400">{errors.subject[0]}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#F4F5F6]/85"
        >
          Message *
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          value={form.message}
          onChange={handleChange}
          className="mt-2 w-full rounded-sm border border-[#17334A] bg-[#091827] px-4 py-3 text-sm text-[#F4F5F6] focus:border-[#C7A66B] focus:outline-none"
        />
        {errors.message?.[0] && (
          <p className="mt-1 text-xs text-red-400">{errors.message[0]}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#C7A66B] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#091827] transition-colors hover:bg-[#d9be8d] disabled:opacity-60 sm:w-auto"
      >
        {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
        {submitting ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}
