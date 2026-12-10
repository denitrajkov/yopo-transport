import type { Metadata } from "next";
import { ThankYou } from "@/components/ThankYou";

export const metadata: Metadata = {
  title: "Application Received",
  alternates: { canonical: "/apply-for-dispatch/thank-you" },
  robots: { index: false, follow: true },
};

export default function DispatchThankYouPage() {
  return (
    <ThankYou
      title="Application Received"
      message="Thank you for applying for a dispatch position with Yopo Expedite. Our team will review your CV and reach out to you shortly."
    />
  );
}
