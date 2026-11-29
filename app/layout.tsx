import type { Metadata, Viewport } from "next";
import { IMAGE_VERSION } from "@/lib/image-version";
import "./globals.css";

const heroImageSrcSet = [640, 960, 1440, 1920]
  .map(
    (width) =>
      `/images/sup-sunrise-${width}.avif?v=${IMAGE_VERSION} ${width}w`,
  )
  .join(", ");

export const metadata: Metadata = {
  metadataBase: new URL("https://bodyblissbali.com"),
  title: "Body Bliss Bali | Pilates Beyond the Studio",
  description:
    "A Bali Pilates community rooted in Contrology. Discover mat Pilates, SUP Pilates, retreats, and gatherings with Body Bliss Bali.",
  keywords: [
    "Pilates Bali",
    "Mat Pilates Bali",
    "SUP Pilates Bali",
    "Body Bliss Bali",
    "Pilates community",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon-32.png",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "Body Bliss Bali | Pilates Beyond the Studio",
    description:
      "Move. Connect. Belong. Discover a Pilates community on the island of Bali.",
    url: "https://bodyblissbali.com/",
    siteName: "Body Bliss Bali",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: `/images/body-bliss-og.jpg?v=${IMAGE_VERSION}`,
        width: 1200,
        height: 630,
        alt: "Body Bliss Bali community practicing SUP Pilates at sunrise",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Body Bliss Bali | Pilates Beyond the Studio",
    description:
      "Move. Connect. Belong. Discover a Pilates community on the island of Bali.",
    images: [`/images/body-bliss-og.jpg?v=${IMAGE_VERSION}`],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#fff2dc",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          rel="preload"
          href="/fonts/bebas-neue-cyrillic.woff"
          as="font"
          type="font/woff"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href={`/images/sup-sunrise-960.avif?v=${IMAGE_VERSION}`}
          as="image"
          type="image/avif"
          imageSrcSet={heroImageSrcSet}
          imageSizes="(max-width: 900px) 62vw, (max-width: 1100px) 35vw, (max-width: 1400px) 32vw, 450px"
          fetchPriority="high"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
