import type { Metadata } from "next";
import "./globals.css";

// Using system fonts as fallback for sandbox environment
// In production, you can restore Google Fonts import if needed

export const metadata: Metadata = {
  title: "ARGOS Quant System — Quantitative Risk Management Simulator",
  description:
    "Educational risk management software for retail traders. Calculate optimal position sizing using Kelly Criterion, Bayesian inference, and behavioral analysis. No financial advice. You decide every trade.",
  keywords: [
    "risk management",
    "position sizing",
    "Kelly Criterion",
    "Bayesian inference",
    "behavioral finance",
    "trading education",
    "quantitative analysis",
    "prop firm trading",
  ],
  icons: {
    icon: "/logo.webp",
    shortcut: "/logo.webp",
    apple: "/logo.webp",
  },
  openGraph: {
    title: "ARGOS Quant System — Quantitative Risk Management Simulator",
    description: "The math your broker won't teach you. Educational risk management software for serious traders.",
    type: "website",
    images: [
      {
        url: "/logo.webp",
        width: 1200,
        height: 630,
        alt: "ARGOS Quant System Logo",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        {/* Plausible Analytics - Privacy-friendly, GDPR-compliant - Only in production */}
        {process.env.NODE_ENV === 'production' && (
          <script
            defer
            data-domain={process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN || "argos-quant.com"}
            src="https://plausible.io/js/script.js"
          ></script>
        )}
        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              "name": "ARGOS Quant System",
              "applicationCategory": "FinanceApplication",
              "description": "Quantitative risk management simulator for retail traders using Kelly Criterion, Bayesian inference, and behavioral analysis.",
              "operatingSystem": "Web",
              "offers": {
                "@type": "Offer",
                "price": "5.00",
                "priceCurrency": "EUR"
              }
            })
          }}
        />
      </head>
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
