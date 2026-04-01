import type { Metadata } from "next";
import { Montserrat, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Jumigo Logistics Tanzania - Clearing & Forwarding Services",
    template: "%s - Jumigo Logistics Tanzania",
  },
  description:
    "Your trusted partner for import and export logistics in Tanzania. Fast, reliable clearing and forwarding at ports, airports, and borders.",
  metadataBase: new URL("http://jumigologistics.co.tz"),
  keywords: [
    "clearing and forwarding",
    "logistics Tanzania",
    "cargo clearance",
    "import export",
    "Dar es Salaam",
    "customs agent",
    "Jumigo Logistics",
  ],
  authors: [{ name: "Jumigo Logistics (T) Limited" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "http://jumigologistics.co.tz",
    siteName: "Jumigo Logistics Tanzania",
    title: "Jumigo Logistics Tanzania - Clearing & Forwarding Services",
    description:
      "Your trusted partner for import and export logistics in Tanzania. Fast, reliable clearing and forwarding at ports, airports, and borders.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${inter.variable} h-full antialiased`}
    >
      <head>
        <link rel="icon" href="/favicon.png" type="image/png" />
      </head>
      <body className="min-h-full flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
