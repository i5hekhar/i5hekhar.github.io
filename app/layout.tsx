import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://i5hekhar.github.io";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Chandrashekhar Patel | Senior GoLang Engineer & Distributed Systems",
    template: "%s | Chandrashekhar Patel",
  },
  description:
    "Senior GoLang Engineer at Publicis Sapient with 7+ years of experience in distributed systems, Apache Kafka, Kubernetes, multi-cloud (AWS, GCP, Azure), and AI/LLM infrastructure.",
  keywords: [
    "Chandrashekhar Patel",
    "Senior GoLang Engineer",
    "Go Developer",
    "Distributed Systems",
    "Apache Kafka",
    "Kubernetes",
    "Publicis Sapient",
    "AI Infrastructure",
    "LLM Platform",
    "Hyderabad",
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
        url: "/og-image.png", // Add a 1200x630 image in public/og-image.png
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
    addressLocality: "Hyderabad",
    addressRegion: "Telangana",
    postalCode: "500081",
    addressCountry: "IN",
  },
  sameAs: ["https://github.com/i5hekhar", "https://linkedin.com/in/i5hekhar"],
  knowsAbout: [
    "Go",
    "Distributed Systems",
    "Apache Kafka",
    "RabbitMQ",
    "Kubernetes",
    "AWS",
    "GCP",
    "Azure",
    "PostgreSQL",
    "OpenTelemetry",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
