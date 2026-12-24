import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

const siteUrl = "https://i5hekhar.github.io";
const gtmId = "GTM-PZ6FVVCH";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Chandrashekhar Patel | Senior GoLang Engineer & Distributed Systems",
    template: "%s | Chandrashekhar Patel",
  },
  description:
    "Senior GoLang Engineer at Optum with 7+ years of experience in distributed systems, Apache Kafka, vLLM, Triton, RAG pipelines, GPU scheduling, OpenTelemetry, and Kubernetes.",
  keywords: [
    "Chandrashekhar Patel",
    "Senior GoLang Engineer",
    "Go Developer",
    "Distributed Systems",
    "Apache Kafka",
    "vLLM",
    "Triton",
    "RAG Pipelines",
    "GPU Scheduling",
    "OpenTelemetry",
    "Kubernetes",
    "Publicis Sapient",
    "Optum",
    "Resume",
    "Portfolio",
    "Sagar, India",
  ],
  authors: [{ name: "Chandrashekhar Patel", url: siteUrl }],
  creator: "Chandrashekhar Patel",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Chandrashekhar Patel — Portfolio",
    title: "Chandrashekhar Patel | Senior GoLang Engineer",
    description:
      "Distributed systems, event-driven Kafka pipelines, Kubernetes, and AI infrastructure engineering.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Chandrashekhar Patel — Senior GoLang Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Chandrashekhar Patel | Senior GoLang Engineer",
    description:
      "7+ years building high-throughput Go microservices, Kafka pipelines, and cloud-native AI infrastructure.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Chandrashekhar Patel",
  jobTitle: "Senior GoLang Engineer",
  worksFor: {
    "@type": "Organization",
    name: "Publicis Sapient",
  },
  url: siteUrl,
  email: "mailto:computershekhar@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Sagar",
    addressRegion: "Madhya Pradesh",
    postalCode: "470002",
    addressCountry: "IN",
  },
  sameAs: [
    "https://github.com/chandra_patel",
    "https://linkedin.com/in/chandra_patel",
  ],
  knowsAbout: [
    "Go",
    "Distributed Systems",
    "Apache Kafka",
    "vLLM",
    "Triton Inference Server",
    "RAG Pipelines",
    "GPU Scheduling",
    "OpenTelemetry",
    "Kubernetes",
    "AWS",
    "GCP",
    "Azure",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>

        {/* Google Tag Manager & dataLayer init */}
        <Script
          id="gtm-script"
          strategy="afterInteractive"
          src={`https://www.googletagmanager.com/gtm.js?id=${gtmId}`}
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          `}
        </Script>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
