import type { Metadata, Viewport } from "next";
import { Inter, Sora } from "next/font/google";
import { CompassGimbalPreloader } from "@/components/ui/CompassGimbalPreloader";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#091827",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.riqzorashipping.com"),
  title: {
    default: "Riqzora Shipping | Moving Trade. Connecting Markets.",
    template: "%s | Riqzora Shipping",
  },
  description:
    "Dubai-based shipping and logistics solutions company connecting businesses across UAE, India, and international markets through coordinated partner networks.",
  keywords: [
    "Shipping company Dubai",
    "Freight forwarding UAE",
    "Sea freight Dubai",
    "Air freight UAE",
    "Container shipping Dubai",
    "Ship chartering UAE",
    "Project cargo logistics",
    "International shipping and logistics",
    "Riqzora Shipping",
  ],
  openGraph: {
    type: "website",
    locale: "en_AE",
    url: "https://www.riqzorashipping.com",
    siteName: "Riqzora Shipping",
    title: "Riqzora Shipping | Moving Trade. Connecting Markets.",
    description:
      "Shipping and logistics solutions connecting businesses across UAE, India, and international markets.",
    images: [
      {
        url: "/images/og-riqzora.jpg",
        width: 1200,
        height: 630,
        alt: "Riqzora Shipping — Moving Trade. Connecting Markets.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Riqzora Shipping | Moving Trade. Connecting Markets.",
    description:
      "Dubai-based shipping and logistics solutions company connecting businesses across international markets.",
    images: ["/images/og-riqzora.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/brand/riqzora-primary.png",
    apple: "/brand/riqzora-primary.png",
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
      className={`${sora.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#091827] text-[#F4F5F6] selection:bg-[#C7A66B] selection:text-[#091827] pl-0 lg:pl-[var(--sidebar-offset,96px)] transition-[padding] duration-300 ease-out">
        <CompassGimbalPreloader />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-md focus:bg-[#C7A66B] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#091827]"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
