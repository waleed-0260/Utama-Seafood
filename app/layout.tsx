import type { Metadata } from "next";
import { Lora, DM_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CartSidebar } from "@/components/cart/CartSidebar";
import { Toaster } from "@/components/ui/sonner";

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Utama Seafood Village & Farm",
  description:
    "Fresh From Farm to Table — Live Seafood in a Kampung Setting. KL's only farm-to-table seafood village in Bandar Utama, Petaling Jaya.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${lora.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-forest-dark">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <CartSidebar />
        <Toaster position="top-right" />
      </body>
    </html>
  );
}
