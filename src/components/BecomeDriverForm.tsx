"use client";

import { conversion } from "./GoogleAnalytics";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { trackEvent } from "@/lib/fbq";

type Status = "idle" | "submitting" | "success" | "error";

const inputStyles =
  "w-full rounded-lg border border-navy-900/15 bg-white px-4 py-3 text-sm text-navy-950 placeholder:text-navy-500 transition-colors duration-200 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/30";

const labelStyles = "mb-1.5 block text-sm font-medium text-navy-900";

// Vercel rejects request bodies over 4.5 MB before they reach our API route,
// so keep the upload safely under that.
const MAX_UPLOAD_BYTES = 4 * 1024 * 1024;
// Phone photos are often 3–8 MB; shrink anything bigger than this.
const SHRINK_ABOVE_BYTES = 1.5 * 1024 * 1024;
const MAX_IMAGE_SIDE = 2400;

const ERROR_MESSAGES = {
  generic: "Something went wrong. Please try again or contact us directly.",
  tooLarge:
    "Your CDL file is too large. Please upload a photo or a PDF under 4 MB.",
  rateLimited:
    "Too many attempts. Please wait a few minutes and try again, or contact us directly.",
};

/**
 * Re-encodes a large photo as a smaller JPEG (still easily readable).
 * Returns the original file if it's not an image, already small, or the
 * browser can't decode it (e.g. HEIC on desktop Chrome).
 */
async function shrinkImage(file: File): Promise<File> {
  if (!file.type.startsWith("image/") || file.size <= SHRINK_ABOVE_BYTES) return file;
  try {
    const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
    const scale = Math.min(1, MAX_IMAGE_SIDE / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext("2d")?.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();
    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, "image/jpeg", 0.85),
    );
    if (!blob || blob.size >= file.size) return file;
    const name = `${file.name.replace(/\.[^.]+$/, "") || "cdl"}.jpg`;
    return new File([blob], name, { type: "image/jpeg" });
  } catch {
    return file;
  }
}

export function BecomeDriverForm() {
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
      const cdl = formData.get("cdl");
      if (cdl instanceof File && cdl.size > 0) {
        const upload = await shrinkImage(cdl);
        if (upload.size > MAX_UPLOAD_BYTES) {
          fail(ERROR_MESSAGES.tooLarge);
          return;
        }
        formData.set("cdl", upload);
      }

      const response = await fetch("/api/driver-application", {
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
          conversion("driver_application_submit");
        }
        // Only after the API confirmed the application was sent. Event name
        // only — no form data goes to Meta.
        trackEvent("Lead");
        form.reset();
        router.push("/become-a-driver/thank-you");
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

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="dateOfBirth" className={labelStyles}>
            Date of Birth<span className="text-purple-600"> *</span>
          </label>
          <input
            id="dateOfBirth"
            name="dateOfBirth"
            type="date"
            required
            autoComplete="bday"
            className={inputStyles}
          />
        </div>
        <div>
          <label htmlFor="experience" className={labelStyles}>
            Years of Driving Experience
            <span className="text-purple-600"> *</span>
          </label>
          <input
            id="experience"
            name="experience"
            type="number"
            required
            min={0}
            max={60}
            step={1}
            inputMode="numeric"
            className={inputStyles}
            placeholder="e.g. 5"
          />
        </div>
      </div>

      <div>
        <label htmlFor="cdl" className={labelStyles}>
          Upload CDL (PDF or Image)<span className="text-purple-600"> *</span>
        </label>
        <input
          id="cdl"
          name="cdl"
          type="file"
          required
          accept=".pdf,image/*"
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