import type { Metadata } from "next";
import { Lexend_Deca, Inter, Hind } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";

const lexend = Lexend_Deca({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-lexend",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
});

const hind = Hind({
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hind",
});

export const metadata: Metadata = {
  title: "Bharat CRM — Aapka Business, Aapki Bhasha",
  description: "CRM built for Indian entrepreneurs. Made for IndiaMart, JustDial, WhatsApp leads.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${lexend.variable} ${inter.variable} ${hind.variable} font-inter antialiased`}>
        {children}
        <Toaster
          position="top-right"
          richColors
          toastOptions={{
            style: { fontFamily: "var(--font-inter)" }
          }}
        />
      </body>
    </html>
  );
}
