import type { Metadata } from "next";
import Footer from "@/components/footer/Footer";
import Navbar from "@/components/navbar/Navbar";
import BottomSignup from "@/components/newsletter-signup/BottomSignup";
import NewsletterPopup from "@/components/newsletter-signup/NewsletterPopup";
import "@/styles/fonts.css";
import "@/styles/variables.css";
import "@/styles/base.css";

export const metadata: Metadata = {
  title: {
    default: "Math and AI 4 Girls",
    template: "%s | Math and AI 4 Girls",
  },
};

// Wraps every page, so pages only contain their own content.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="container">{children}</main>
        <BottomSignup />
        <Footer />
        <NewsletterPopup />
      </body>
    </html>
  );
}
