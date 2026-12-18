import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { DriverChatbot } from "@/components/DriverChatbot";

export default function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <a className="sr-only focus:not-sr-only focus:fixed focus:z-[100] focus:bg-white focus:p-4" href="#main">Skip to content</a>
      <Navbar />
      <main id="main" tabIndex={-1} className="flex-1">{children}</main>
      <Footer />
      <DriverChatbot />
    </>
  );
}
