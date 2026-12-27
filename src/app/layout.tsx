import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import SessionProvider from "@/components/SessionProvider";
import WhatsAppButton from "@/components/WhatsAppButton";
import { LanguageProvider } from "@/contexts/LanguageContext";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://codecraftt.com"),
  title: {
    default: "CodeCraftt — Web Design & Branding Studio | Costa Rica",
    template: "%s | CodeCraftt",
  },
  description:
    "Codecraftt is a web design, branding, and digital development studio based in Costa Rica. We design brand identities and build high-converting websites for law firms, professional services, and businesses across Costa Rica, the US, and Latin America.",
  keywords: [
    "web design company Costa Rica",
    "branding studio Costa Rica",
    "website design services",
    "custom website development",
    "logo design company",
    "brand identity design",
    "landing page design",
    "web design agency",
    "Webflow agency",
    "Next.js website agency",
    "e-commerce website design",
    "Shopify website design",
    "website redesign services",
    "UX UI design studio",
    "creative branding agency",
    "web design Latin America",
    "conversion-focused web design",
  ],
  authors: [{ name: "Manuel Portuguez", url: "https://codecraftt.com" }],
  creator: "CodeCraftt",
  publisher: "CodeCraftt",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://codecraftt.com",
    title: "CodeCraftt — Web Design & Branding Studio",
    description:
      "Web design and branding studio in Costa Rica. Brand identities and high-converting custom websites for startups and businesses worldwide.",
    siteName: "CodeCraftt",
    images: [{ url: "/OG-IMAGE.jpeg", width: 1731, height: 909, alt: "CodeCraftt" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "CodeCraftt — Web Design & Branding Studio",
    description: "Web design and branding studio in Costa Rica.",
    images: ["/OG-IMAGE.jpeg"],
    creator: "@codecraftt",
  },
  verification: {
    google: "kIP48Fe7zzAh9a8Fn71-wRp333vS6HQoH2ALXvh0oGk",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    shortcut: "/favicon.ico",
    apple: "/icon.png",
  },
};

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "CodeCraftt",
  url: "https://codecraftt.com",
  logo: "https://codecraftt.com/codecraftt-logo.png",
  description: "Codecraftt is a web design, branding, and digital development studio based in Costa Rica, founded by Manuel Portuguez. We design brand identities and build high-converting websites for law firms, professional service firms, and businesses across Costa Rica, the US, and Latin America. 10+ years of experience in UX/UI, branding, and full-stack development.",
  address: { "@type": "PostalAddress", addressLocality: "Curridabat", addressRegion: "San José", addressCountry: "CR" },
  contactPoint: { "@type": "ContactPoint", contactType: "sales", email: "hello@codecraftt.com", telephone: "+50683442522", availableLanguage: ["English", "Spanish"] },
  sameAs: ["https://github.com/manupor", "https://linkedin.com/in/manuelportuguez", "https://instagram.com/codecraftt", "https://manuportuguez.com"],
  founder: { "@type": "Person", name: "Manuel Portuguez", url: "https://manuportuguez.com", jobTitle: "Founder, Web Designer & Developer" },
  knowsAbout: ["Web Design", "Brand Identity", "UX/UI Design", "Next.js", "Webflow", "Shopify", "WordPress", "Legaltech Costa Rica", "Diseño web Costa Rica", "Sitios web para abogados"],
  areaServed: ["Costa Rica", "United States", "Mexico", "Latin America"],
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Web Design, Branding & Digital Development",
  provider: {
    "@type": "Organization",
    name: "Codecraftt",
    url: "https://codecraftt.com",
  },
  areaServed: ["Costa Rica", "United States", "Latin America"],
  serviceType: ["Web Design", "Brand Identity", "Logo Design", "Landing Pages", "E-commerce", "UX/UI Design"],
  description: "Custom web design, brand identity, and digital development for law firms, professional services, and businesses in Costa Rica and the United States.",
};

const localSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "CodeCraftt",
  description: "Web design, branding, and logo design studio in Costa Rica serving clients in the US and Latin America.",
  url: "https://codecraftt.com",
  telephone: "+50683442522",
  email: "hello@codecraftt.com",
  address: { "@type": "PostalAddress", streetAddress: "Curridabat", addressLocality: "San José", addressCountry: "CR" },
  geo: { "@type": "GeoCoordinates", latitude: 9.9281, longitude: -84.0507 },
  priceRange: "$$",
  currenciesAccepted: "USD",
  openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday"], opens: "09:00", closes: "18:00" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      </head>
      <body className={`${spaceGrotesk.variable} antialiased bg-[#090a0c] text-[#efece7]`}>
        <Script src="https://www.googletagmanager.com/gtag/js?id=AW-18229958933" strategy="afterInteractive" />
        <Script id="google-ads-gtag" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-18229958933');
          `}
        </Script>
        <LanguageProvider>
          <SessionProvider>{children}</SessionProvider>
          <WhatsAppButton />
        </LanguageProvider>
      </body>
    </html>
  );
}
