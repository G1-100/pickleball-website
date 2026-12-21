import type { Metadata } from "next";
import "./globals.css";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import NotificationBanner from "@/components/NotificationBanner"; 

export const metadata: Metadata = {
  title: "Trojan Pickleball Club",
  description: "USC's official pickleball club",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Navbar />
        <NotificationBanner />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
