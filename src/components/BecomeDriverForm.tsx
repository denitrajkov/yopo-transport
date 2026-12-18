"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { trackEvent } from "@/lib/fbq";
import { conversion } from "./GoogleAnalytics";

type Status = "idle" | "submitting" | "success" | "error";

const inputStyles =
  "w-full min-w-0 scroll-mt-32 rounded-lg border border-navy-900/15 bg-white px-4 py-3 text-base text-navy-950 placeholder:text-navy-500 transition-colors duration-200 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/30 user-invalid:border-red-600 sm:text-sm";

const labelStyles = "mb-1.5 block text-sm font-medium text-navy-900";

// Vercel rejects request bodies over 4.5 MB before they reach our API route,
// so keep the upload safely under that.
const MAX_UPLOAD_BYTES = 4 * 1024 * 1024;
// Phone photos are often 3–8 MB; shrink anything bigger than this.
const SHRINK_ABOVE_BYTES = 1.5 * 1024 * 1024;
const MAX_IMAGE_SIDE = 2400;

const ERROR_MESSAGES = {
  generic: "We couldn’t confirm receipt of your application. Check your connection or contact recruiting before trying again.",
  invalidFile: "Choose a nonempty PDF or photo of your CDL.",
  tooLarge:
    "Your CDL file is too large. Please upload a photo or a PDF under 4 MB.",
  rateLimited:
    "Too many attempts. Please wait before trying again.",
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
  const started = useRef(false);
  const submitting = useRef(false);

  function fail(message: string) {
    submitting.current = false;
    setErrorMessage(message);
    setStatus("error");
    conversion("driver_form_error");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;
    submitting.current = true;
    setStatus("submitting");

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const cdl = formData.get("cdl");
      if (!(cdl instanceof File) || !cdl.size ||
        (!cdl.type.startsWith("image/") && cdl.type !== "application/pdf" &&
          !/\.(pdf|jpe?g|png|webp|heic|heif)$/i.test(cdl.name))) {
        fail(ERROR_MESSAGES.invalidFile);
        return;
      }
      const upload = await shrinkImage(cdl);
      if (upload.size > MAX_UPLOAD_BYTES) {
        fail(ERROR_MESSAGES.tooLarge);
        return;
      }
      formData.set("cdl", upload);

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

      if (!response.ok || result.success !== true) {
        fail(ERROR_MESSAGES.generic);
        return;
      }
    } catch {
      fail(ERROR_MESSAGES.generic);
      return;
    }

    // The API also returns success for the spam trap. Count real sends only.
    if (!String(formData.get("website") ?? "").trim()) {
      conversion("driver_application_submit");
      trackEvent("Lead");
    }
    setStatus("success");
    form.reset();
    router.push("/become-a-driver/thank-you");
  }

  return (
    <form
      id="application"
      tabIndex={-1}
      aria-labelledby="application-heading"
      method="post"
      action="/api/driver-application"
      encType="multipart/form-data"
      onSubmit={handleSubmit}
      onChange={(event) => {
        if (!(event.target instanceof HTMLInputElement) || event.target.name === "website") return;
        if (!started.current) {
          started.current = true;
          conversion("driver_form_start");
        }
        if (status === "error") setStatus("idle");
      }}
      onInvalidCapture={(event) => {
        // Native validation reports every invalid control in a single attempt.
        if (event.target === event.currentTarget.querySelector("input:invalid")) {
          conversion("driver_form_error");
        }
      }}
      className="scroll-mt-24 space-y-6"
    >
      <div className="border-t border-navy-900/10 pt-5">
        <h2 id="application-heading" className="font-display text-xl font-semibold text-navy-950">
          Owner operator application
        </h2>
        <p className="mt-1 text-sm text-navy-600">All fields are required.</p>
      </div>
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
            autoCapitalize="none"
            spellCheck={false}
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
            pattern={String.raw`\+?(?:[\s.\(\)\-]*[0-9]){10,15}\s*(?:(?:[xX]|[eE][xX][tT]\.?)\s*[0-9]{1,6})?`}
            title="Enter a phone number with area code, for example (312) 555-0142."
            className={inputStyles}
            placeholder="(312) 555-0142"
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
            min={2}
            max={60}
            step={1}
            inputMode="numeric"
            aria-describedby="experience-help"
            className={inputStyles}
            placeholder="e.g. 5"
          />
          <p id="experience-help" className="mt-1.5 text-sm text-navy-600">
            Enter completed years. Minimum 2 years.
          </p>
        </div>
      </div>

      <div>
        <label htmlFor="cdl" className={labelStyles}>
          Upload CDL<span className="text-purple-600"> *</span>
        </label>
        <p id="cdl-help" className="mb-3 text-sm leading-relaxed text-navy-600">
          Choose a readable photo or PDF, up to 4 MB. Larger photos may be resized on your device.
        </p>
        <input
          id="cdl"
          name="cdl"
          type="file"
          required
          accept=".pdf,image/*"
          aria-describedby="cdl-help"
          className="block w-full min-w-0 scroll-mt-36 rounded-lg text-sm text-navy-600 file:mr-3 file:rounded-full file:border-0 file:bg-purple-500 file:px-4 file:py-3 file:text-sm file:font-semibold file:text-white file:transition-colors file:duration-200 hover:file:bg-purple-600"
        />
      </div>

      <div className="flex items-start gap-3">
        <input
          id="consent"
          name="consent"
          type="checkbox"
          required
          className="h-6 w-6 shrink-0 scroll-mt-32 rounded border-navy-900/30 accent-purple-600"
        />
        <div className="text-sm leading-relaxed text-navy-700">
          <label htmlFor="consent">
            I agree that Yopo Expedite may collect and use the information
            provided in this form to review my application.
            <span className="text-purple-600"> *</span>
          </label>{" "}
          <Link href="/privacy-policy" target="_blank" rel="noopener noreferrer" className="font-semibold text-purple-700 underline">
            Privacy policy (opens in a new tab)
          </Link>
        </div>
      </div>

      <button
        type="submit"
        disabled={status === "submitting" || status === "success"}
        aria-live="polite"
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-purple-500 px-7 py-3.5 text-sm font-semibold tracking-wide text-white transition-all duration-300 hover:bg-purple-600 hover:shadow-lg hover:shadow-purple-500/25 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {status === "success" ? "Application Received" : status === "submitting" ? "Submitting…" : "Submit Application"}
      </button>

      {status === "error" ? (
        <p role="alert" className="text-sm text-red-600">
          {errorMessage}{" "}
          <a href="#recruiting" className="font-semibold underline">Contact recruiting</a>
        </p>
      ) : null}
    </form>
  );
}
