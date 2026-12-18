"use client";

import { conversion } from "./GoogleAnalytics";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { trackEvent } from "@/lib/fbq";

type Status = "idle" | "submitting" | "success" | "error";

const inputStyles =
  "w-full rounded-lg border border-navy-900/15 bg-white px-4 py-3 text-sm text-navy-950 placeholder:text-navy-500 transition-colors duration-200 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/30";

const labelStyles = "mb-1.5 block text-sm font-medium text-navy-900";

// Vercel rejects request bodies over 4.5 MB before they reach our API route.
const MAX_UPLOAD_BYTES = 4 * 1024 * 1024;

const ERROR_MESSAGES = {
  generic: "Something went wrong. Please try again or contact us directly.",
  tooLarge: "Your CV file is too large. Please upload a PDF or Word file under 4 MB.",
  rateLimited:
    "Too many attempts. Please wait a few minutes and try again, or contact us directly.",
};

export function DispatchApplicationForm() {
  const router = useRouter();
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState(ERROR_MESSAGES.generic);

  function fail(message: string) {
    setErrorMessage(message);
    setStatus("error");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const cv = formData.get("cv");
      if (cv instanceof File && cv.size > MAX_UPLOAD_BYTES) {
        fail(ERROR_MESSAGES.tooLarge);
        return;
      }

      const response = await fetch("/api/dispatch-application", {
        method: "POST",
        body: formData,
      });
      if (response.status === 413) {
        fail(ERROR_MESSAGES.tooLarge);
        return;
      }
      if (response.status === 429) {
        fail(ERROR_MESSAGES.rateLimited);
        return;
      }
      const result = await response.json();

      if (response.ok && result.success) {
        if (!String(formData.get("website") ?? "").trim()) {
          conversion("dispatch_application_submit");
        }
        trackEvent("Lead");
        form.reset();
        router.push("/apply-for-dispatch/thank-you");
      } else {
        fail(ERROR_MESSAGES.generic);
      }
    } catch {
      fail(ERROR_MESSAGES.generic);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-label="Leave blank" className="absolute left-[-9999px] h-0 w-0 opacity-0"
        aria-hidden="true"
      />
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="firstName" className={labelStyles}>
            First Name<span className="text-purple-600"> *</span>
          </label>
          <input
            id="firstName"
            name="firstName"
            type="text"
            required
            autoComplete="given-name"
            className={inputStyles}
            placeholder="Jane"
          />
        </div>
        <div>
          <label htmlFor="lastName" className={labelStyles}>
            Last Name<span className="text-purple-600"> *</span>
          </label>
          <input
            id="lastName"
            name="lastName"
            type="text"
            required
            autoComplete="family-name"
            className={inputStyles}
            placeholder="Smith"
          />
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className={labelStyles}>
            Email<span className="text-purple-600"> *</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className={inputStyles}
            placeholder="jane@example.com"
          />
        </div>
        <div>
          <label htmlFor="phone" className={labelStyles}>
            Phone<span className="text-purple-600"> *</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            className={inputStyles}
            placeholder="(555) 010-2024"
          />
        </div>
      </div>

      <div>
        <label htmlFor="experience" className={labelStyles}>
          Years of Dispatch Experience<span className="text-purple-600"> *</span>
        </label>
        <input
          id="experience"
          name="experience"
          type="number"
          required
          min={0}
          max={50}
          step={1}
          inputMode="numeric"
          className={`${inputStyles} sm:max-w-[calc(50%-0.75rem)]`}
          placeholder="e.g. 3"
        />
      </div>

      <div>
        <label htmlFor="cv" className={labelStyles}>
          Upload CV (PDF or Word)<span className="text-purple-600"> *</span>
        </label>
        <input
          id="cv"
          name="cv"
          type="file"
          required
          accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          className="block w-full rounded-lg text-sm text-navy-600 file:mr-4 file:rounded-full file:border-0 file:bg-purple-500 file:px-5 file:py-2.5 file:text-sm file:font-semibold file:text-white file:transition-colors file:duration-200 hover:file:bg-purple-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500/30"
        />
      </div>

      <div className="flex items-start gap-3">
        <input
          id="consent"
          name="consent"
          type="checkbox"
          required
          className="mt-1 h-4 w-4 shrink-0 rounded border-navy-900/30 text-purple-500 focus:ring-2 focus:ring-purple-500/40"
        />
        <label htmlFor="consent" className="text-sm leading-relaxed text-navy-700">
          I agree that Yopo Expedite may collect and use the information
          provided in this form to review my application.
          <span className="text-purple-600"> *</span>
        </label>
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-purple-500 px-7 py-3.5 text-sm font-semibold tracking-wide text-white transition-all duration-300 hover:bg-purple-600 hover:shadow-lg hover:shadow-purple-500/25 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {status === "submitting" ? "Submitting..." : "Submit Application"}
      </button>

      {status === "error" ? (
        <p role="alert" className="text-sm text-red-600">
          {errorMessage}
        </p>
      ) : null}
    </form>
  );
}
