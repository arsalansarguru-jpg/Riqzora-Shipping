"use client";

import { useState } from "react";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import {
  CONTAINER_TYPES,
  SERVICE_OPTIONS,
  enquirySchema,
} from "@/lib/validation/enquiry";

interface QuoteFormProps {
  initialService?: string;
}

const CONTAINER_RELEVANT_SERVICES = new Set<string>([
  "Sea Freight",
  "Container Shipping",
  "Freight Forwarding",
  "Import & Export",
  "Project Cargo",
]);

export function QuoteForm({ initialService }: QuoteFormProps) {
  const defaultService = SERVICE_OPTIONS.includes(
    initialService as (typeof SERVICE_OPTIONS)[number]
  )
    ? (initialService as (typeof SERVICE_OPTIONS)[number])
    : "Sea Freight";

  const [form, setForm] = useState({
    fullName: "",
    companyName: "",
    email: "",
    phone: "",
    serviceType: defaultService,
    originCity: "",
    originCountry: "",
    destinationCity: "",
    destinationCountry: "",
    cargoDescription: "",
    cargoWeight: "",
    cargoDimensions: "",
    containerType: "Not Applicable",
    expectedShippingDate: "",
    additionalInstructions: "",
    website: "",
  });

  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [successRef, setSuccessRef] = useState<string | null>(null);

  const showContainerField = CONTAINER_RELEVANT_SERVICES.has(form.serviceType);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const parsed = enquirySchema.safeParse(form);
    if (!parsed.success) {
      setFieldErrors(parsed.error.flatten().fieldErrors);
      setSubmitError("Please check the highlighted fields below.");
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "quote", ...parsed.data }),
      });

      const data = (await response.json()) as {
        error?: string;
        referenceNumber?: string;
        issues?: Record<string, string[]>;
      };

      if (!response.ok) {
        if (data.issues) setFieldErrors(data.issues);
        setSubmitError(
          data.error || "Unable to submit your quotation request right now."
        );
        return;
      }

      setSuccessRef(data.referenceNumber || "RQZ-SUBMITTED");
    } catch {
      setSubmitError(
        "A network error occurred. Please try again or email assist@riqzorashipping.com."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (successRef) {
    return (
      <div className="rounded-sm border border-[#C7A66B]/40 bg-[#0d2033] p-8 text-center sm:p-12">
        <CheckCircle2 className="mx-auto h-12 w-12 text-[#C7A66B]" />
        <h2 className="mt-5 font-heading text-2xl font-semibold text-[#F4F5F6]">
          Quotation Request Received
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#8793A0]">
          Thank you for contacting Riqzora Shipping. Your enquiry has been
          logged for partner coordination.
        </p>
        <div className="mt-6 inline-block rounded-sm border border-[#C7A66B]/30 bg-[#091827] px-6 py-3">
          <span className="block text-[11px] uppercase tracking-[0.18em] text-[#8793A0]">
            Submission Reference
          </span>
          <span className="mt-1 block font-heading text-lg font-semibold text-[#C7A66B]">
            {successRef}
          </span>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-8 rounded-sm border border-[#17334A] bg-[#0b1f31] p-6 sm:p-10"
    >
      {/* Honeypot field */}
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

      {/* Customer Details */}
      <div>
        <h2 className="font-heading text-lg font-semibold text-[#C7A66B]">
          1. Contact Information
        </h2>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <Field
            label="Full Name *"
            name="fullName"
            value={form.fullName}
            onChange={handleChange}
            error={fieldErrors.fullName?.[0]}
            placeholder="e.g. Tariq Al Mansoor"
          />
          <Field
            label="Company Name *"
            name="companyName"
            value={form.companyName}
            onChange={handleChange}
            error={fieldErrors.companyName?.[0]}
            placeholder="e.g. Gulf Horizon Trading LLC"
          />
          <Field
            label="Business Email *"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            error={fieldErrors.email?.[0]}
            placeholder="name@company.com"
          />
          <Field
            label="Phone Number *"
            name="phone"
            type="tel"
            value={form.phone}
            onChange={handleChange}
            error={fieldErrors.phone?.[0]}
            placeholder="+971 50 000 0000"
          />
        </div>
      </div>

      {/* Shipment Details */}
      <div className="border-t border-[#17334A] pt-8">
        <h2 className="font-heading text-lg font-semibold text-[#C7A66B]">
          2. Shipment &amp; Route Details
        </h2>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label
              htmlFor="serviceType"
              className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#F4F5F6]/85"
            >
              Required Service *
            </label>
            <select
              id="serviceType"
              name="serviceType"
              value={form.serviceType}
              onChange={handleChange}
              className="mt-2 w-full rounded-sm border border-[#17334A] bg-[#091827] px-4 py-3 text-sm text-[#F4F5F6] focus:border-[#C7A66B] focus:outline-none"
            >
              {SERVICE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <Field
            label="Origin City / Port *"
            name="originCity"
            value={form.originCity}
            onChange={handleChange}
            error={fieldErrors.originCity?.[0]}
            placeholder="e.g. Jebel Ali, Dubai"
          />
          <Field
            label="Origin Country *"
            name="originCountry"
            value={form.originCountry}
            onChange={handleChange}
            error={fieldErrors.originCountry?.[0]}
            placeholder="e.g. United Arab Emirates"
          />
          <Field
            label="Destination City / Port *"
            name="destinationCity"
            value={form.destinationCity}
            onChange={handleChange}
            error={fieldErrors.destinationCity?.[0]}
            placeholder="e.g. Nhava Sheva, Mumbai"
          />
          <Field
            label="Destination Country *"
            name="destinationCountry"
            value={form.destinationCountry}
            onChange={handleChange}
            error={fieldErrors.destinationCountry?.[0]}
            placeholder="e.g. India"
          />
        </div>
      </div>

      {/* Cargo Specifications */}
      <div className="border-t border-[#17334A] pt-8">
        <h2 className="font-heading text-lg font-semibold text-[#C7A66B]">
          3. Cargo Specifications
        </h2>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label
              htmlFor="cargoDescription"
              className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#F4F5F6]/85"
            >
              Cargo Description *
            </label>
            <textarea
              id="cargoDescription"
              name="cargoDescription"
              rows={3}
              value={form.cargoDescription}
              onChange={handleChange}
              placeholder="Commodity type, HS code if known, packaging type (pallets, crates, loose, etc.)"
              className="mt-2 w-full rounded-sm border border-[#17334A] bg-[#091827] px-4 py-3 text-sm text-[#F4F5F6] placeholder:text-[#8793A0]/60 focus:border-[#C7A66B] focus:outline-none"
            />
            {fieldErrors.cargoDescription?.[0] && (
              <p className="mt-1.5 text-xs text-red-400">
                {fieldErrors.cargoDescription[0]}
              </p>
            )}
          </div>

          <Field
            label="Cargo Weight"
            name="cargoWeight"
            value={form.cargoWeight}
            onChange={handleChange}
            placeholder="e.g. 12,500 kg / 18 MT"
          />
          <Field
            label="Cargo Dimensions / Volume"
            name="cargoDimensions"
            value={form.cargoDimensions}
            onChange={handleChange}
            placeholder="e.g. 24 CBM or 240 x 120 x 150 cm"
          />

          {showContainerField && (
            <div>
              <label
                htmlFor="containerType"
                className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#F4F5F6]/85"
              >
                Container Type (If Applicable)
              </label>
              <select
                id="containerType"
                name="containerType"
                value={form.containerType}
                onChange={handleChange}
                className="mt-2 w-full rounded-sm border border-[#17334A] bg-[#091827] px-4 py-3 text-sm text-[#F4F5F6] focus:border-[#C7A66B] focus:outline-none"
              >
                {CONTAINER_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>
          )}

          <Field
            label="Expected Shipping Date"
            name="expectedShippingDate"
            type="date"
            value={form.expectedShippingDate}
            onChange={handleChange}
          />

          <div className="sm:col-span-2">
            <label
              htmlFor="additionalInstructions"
              className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#F4F5F6]/85"
            >
              Additional Instructions
            </label>
            <textarea
              id="additionalInstructions"
              name="additionalInstructions"
              rows={3}
              value={form.additionalInstructions}
              onChange={handleChange}
              placeholder="Incoterms, customs clearance needs, warehousing, or special handling instructions"
              className="mt-2 w-full rounded-sm border border-[#17334A] bg-[#091827] px-4 py-3 text-sm text-[#F4F5F6] placeholder:text-[#8793A0]/60 focus:border-[#C7A66B] focus:outline-none"
            />
          </div>
        </div>
      </div>

      <div className="flex flex-col items-start justify-between gap-4 border-t border-[#17334A] pt-6 sm:flex-row sm:items-center">
        <p className="text-xs text-[#8793A0]">
          By submitting, you agree to our{" "}
          <a href="/privacy-policy" className="text-[#C7A66B] hover:underline">
            Privacy Policy
          </a>
          .
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#C7A66B] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#091827] transition-colors hover:bg-[#d9be8d] disabled:opacity-60"
        >
          {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
          {submitting ? "Submitting Request..." : "Submit Quotation Request"}
        </button>
      </div>
    </form>
  );
}

function Field({
  label,
  name,
  value,
  onChange,
  error,
  type = "text",
  placeholder,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#F4F5F6]/85"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="mt-2 w-full rounded-sm border border-[#17334A] bg-[#091827] px-4 py-3 text-sm text-[#F4F5F6] placeholder:text-[#8793A0]/60 focus:border-[#C7A66B] focus:outline-none"
      />
      {error && <p className="mt-1.5 text-xs text-red-400">{error}</p>}
    </div>
  );
}
