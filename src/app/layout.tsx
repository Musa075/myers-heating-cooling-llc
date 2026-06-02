import type { Metadata, Viewport } from "next";
import { Inter, Poppins } from "next/font/google";
// Core layout components
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import StickyMobileCTA from "../components/layout/StickyMobileCTA";
import FloatingCTA from "../components/layout/FloatingCTA";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Myers Heating & Cooling LLC | HVAC Experts in Rebersburg, PA",
    template: "%s | Myers Heating & Cooling LLC",
  },
  description: "Myers Heating & Cooling LLC provides 5-star HVAC repair, installation, and maintenance in Rebersburg, PA, and surrounding Centre County communities. Reliable, licensed, and honest pricing.",
  metadataBase: new URL("https://myersheatingcoolingpa.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Myers Heating & Cooling LLC | HVAC Experts in Rebersburg, PA",
    description: "5-Star rated local heating and air conditioning experts. Serving Rebersburg and nearby communities with professional repairs, system installations, and proactive maintenance.",
    url: "/",
    siteName: "Myers Heating & Cooling LLC",
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0F2922",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${poppins.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-bg-main text-text-main font-sans">
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
        <StickyMobileCTA />
        <FloatingCTA />
      </body>
    </html>
  );
}
