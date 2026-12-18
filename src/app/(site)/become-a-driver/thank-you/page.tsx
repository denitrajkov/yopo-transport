import type { Metadata } from "next";
import { ThankYou } from "@/components/ThankYou";

export const metadata: Metadata = {
  title: "Application Received",
  // Post-submit confirmation page: own canonical (instead of inheriting "/")
  // and kept out of search results on purpose.
  alternates: { canonical: "/become-a-driver/thank-you" },
  robots: { index: false, follow: true },
};

export default function DriverThankYouPage() {
  return (
    <ThankYou
      title="Application Received"
      message="Thank you for applying as an owner operator. Our recruiting team will review your application and CDL. There’s no need to submit your application again."
    />
  );
}
