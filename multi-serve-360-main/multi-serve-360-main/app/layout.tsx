import "./globals.css";
import type React from "react";
import { Geist, Geist_Mono } from "next/font/google";
import type { Metadata } from "next";
import { ThemeProvider } from "@/components/theme-provider";
import { pageMetadata, siteConfig } from "@/lib/seo-metadata";

const _geist = Geist({ subsets: ["latin"], display: "swap" });
const _geistMono = Geist_Mono({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: pageMetadata.home.title,
  description: pageMetadata.home.description,
  keywords: pageMetadata.home.keywords,
  authors: [{ name: "Multi Serve 360" }],
  creator: "Multi Serve 360",
  publisher: "Multi Serve 360",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.url,
    title: pageMetadata.home.title,
    description: pageMetadata.home.description,
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageMetadata.home.title,
    description: pageMetadata.home.description,
    images: [siteConfig.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "https://res.cloudinary.com/dxrwdxsjr/image/upload/v1762282558/56X56-01_whwee7.webp",
    apple:
      "https://res.cloudinary.com/dxrwdxsjr/image/upload/v1762282558/56X56-01_whwee7.webp",
  },
  alternates: {
    canonical: siteConfig.url,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, viewport-fit=cover"
        />

        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta
          name="apple-mobile-web-app-status-bar-style"
          content="black-translucent"
        />

        <link
          rel="preload"
          as="image"
          href="https://res.cloudinary.com/dxrwdxsjr/image/upload/v1762282558/56X56-01_whwee7.webp"
        />
        <link
          rel="preload"
          as="font"
          href="/fonts/geist.woff2"
          type="font/woff2"
          crossOrigin="anonymous"
        />

        <link rel="prefetch" href="/privacy-policy" />
        <link rel="prefetch" href="/terms-conditions" />
        <link rel="prefetch" href="/refund-policy" />
        <link
          rel="icon"
          href="https://res.cloudinary.com/dxrwdxsjr/image/upload/v1762282558/56X56-01_whwee7.webp"
          sizes="any"
        />
        <link
          rel="apple-touch-icon"
          href="https://res.cloudinary.com/dxrwdxsjr/image/upload/v1762282558/56X56-01_whwee7.webp"
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "Multi Serve 360",
              description: pageMetadata.home.description,
              url: siteConfig.url,
              telephone: siteConfig.phoneNumber,
              email: siteConfig.email,
              areaServed: "IN",
              serviceArea: {
                "@type": "Country",
                name: "India",
              },
              priceRange: "$",
              address: {
                "@type": "PostalAddress",
                addressCountry: "IN",
              },
            }),
          }}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Multi Serve 360",
              logo: siteConfig.ogImage,
              url: siteConfig.url,
              contactPoint: {
                "@type": "ContactPoint",
                contactType: "Customer Support",
                telephone: siteConfig.phoneNumber,
                email: siteConfig.email,
                contactOption: ["TelephoneNumber", "EmailAddress"],
              },
            }),
          }}
        />
      </head>

      <body className={`font-sans antialiased`}>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
