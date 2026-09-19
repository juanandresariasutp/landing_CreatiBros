import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { ThemeProvider } from "@/components/theme-provider";
import { siteConfig } from "@/lib/seo";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "CreatiBros Agencia Creativa | Fotografía y video en Pereira",
    template: "%s | CreatiBros Agencia Creativa",
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  category: "Fotografía y producción audiovisual",
  keywords: [
    "fotógrafos en Pereira",
    "fotografía de eventos Pereira",
    "fotografía de bodas",
    "fotografía de quince años",
    "producción audiovisual Pereira",
    "edición de videos",
    "videos profesionales",
    "manejo de redes sociales",
    "agencia creativa Eje Cafetero",
    "CreatiBros agencia",
    "CreatiBros Agencia Creativa",
  ],
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [{ url: "/icon.png", type: "image/png", sizes: "512x512" }],
    apple: [{ url: "/apple-icon.png", type: "image/png", sizes: "180x180" }],
    shortcut: ["/favicon.ico"],
  },
  openGraph: {
    title: "CreatiBros Agencia Creativa | Fotografía y video en Pereira",
    description: siteConfig.description,
    url: "/",
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.socialImage,
        width: 1200,
        height: 630,
        alt: "CreatiBros Agencia Creativa - Fotografía y video en Pereira",
      },
    ],
    locale: "es_CO",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CreatiBros Agencia Creativa | Fotografía y video en Pereira",
    description: siteConfig.description,
    images: [siteConfig.socialImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const organizationStructuredData = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "ProfessionalService"],
  "@id": `${siteConfig.url}/#organization`,
  name: siteConfig.name,
  alternateName: [siteConfig.shortName, "Creatibros Agencia"],
  url: siteConfig.url,
  logo: `${siteConfig.url}/logo-nuevo-creatibros.svg`,
  image: `${siteConfig.url}${siteConfig.socialImage}`,
  description: siteConfig.description,
  email: siteConfig.email,
  telephone: siteConfig.phone,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Pereira",
    addressRegion: "Risaralda",
    addressCountry: "CO",
  },
  areaServed: [
    "Pereira",
    "Risaralda",
    "Caldas",
    "Quindío",
    "Eje Cafetero",
    "Valle del Cauca",
  ],
  sameAs: [siteConfig.instagram, siteConfig.youtube],
  knowsAbout: [
    "Fotografía de eventos",
    "Fotografía de bodas",
    "Fotografía de quince años",
    "Producción de videos profesionales",
    "Edición de video",
    "Manejo de redes sociales",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: siteConfig.phone,
    email: siteConfig.email,
    contactType: "customer service",
    availableLanguage: "Spanish",
    areaServed: "CO",
  },
};

const websiteStructuredData = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteConfig.url}/#website`,
  url: siteConfig.url,
  name: siteConfig.shortName,
  alternateName: [siteConfig.name, "Creatibros Agencia"],
  inLanguage: "es-CO",
  publisher: {
    "@id": `${siteConfig.url}/#organization`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth" suppressHydrationWarning>
      <body
        className={`${poppins.variable} font-sans antialiased text-cb-dark bg-cb-white dark:bg-cb-dark dark:text-cb-white transition-colors duration-300 relative overflow-x-hidden min-h-screen flex flex-col`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationStructuredData) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteStructuredData) }}
        />
        {/* Global Aurora Background */}
        <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
          {/* Dark Mode Aurora */}
          <div className="hidden dark:block absolute -top-[50%] -left-[50%] w-[200%] h-[200%] opacity-[0.15] mix-blend-screen">
            <div className="absolute top-1/4 left-1/4 w-[40%] h-[40%] bg-cb-navy rounded-full filter blur-[150px] animate-aurora"></div>
            <div className="absolute top-1/3 right-1/4 w-[35%] h-[45%] bg-cb-purple rounded-full filter blur-[180px] animate-aurora-reverse"></div>
            <div className="absolute bottom-1/4 left-1/3 w-[45%] h-[40%] bg-cb-yellow rounded-full filter blur-[200px] animate-aurora"></div>
          </div>
          
          {/* Light Mode Aurora */}
          <div className="dark:hidden absolute -top-[50%] -left-[50%] w-[200%] h-[200%] opacity-[0.4] mix-blend-multiply">
            <div className="absolute top-1/4 left-1/4 w-[30%] h-[40%] bg-cb-cream rounded-full filter blur-[120px] animate-aurora"></div>
            <div className="absolute top-1/3 right-1/4 w-[35%] h-[45%] bg-cb-purple/20 rounded-full filter blur-[140px] animate-aurora-reverse"></div>
            <div className="absolute bottom-1/4 left-1/3 w-[45%] h-[40%] bg-cb-yellow/20 rounded-full filter blur-[120px] animate-aurora"></div>
          </div>
        </div>

        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="relative z-10 flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <WhatsAppButton />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
