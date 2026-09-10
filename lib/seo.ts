import type { Metadata } from "next";

export const siteConfig = {
  name: "CreatiBros Agencia Creativa",
  shortName: "CreatiBros",
  url: "https://www.creatibrosagencia.com",
  description:
    "Agencia creativa en Pereira especializada en fotografía de eventos, videos profesionales y manejo de redes para clientes del Eje Cafetero y el Valle del Cauca.",
  email: "creatibros.co@gmail.com",
  phone: "+573207161427",
  instagram: "https://www.instagram.com/creatibros.co/",
  youtube: "https://www.youtube.com/@CreatiBros-c9h",
  socialImage: "/og-creatibros.jpg",
};

type PageMetadataOptions = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
};

export function createPageMetadata({
  title,
  description,
  path,
  keywords = [],
}: PageMetadataOptions): Metadata {
  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title,
      description,
      url: path,
      siteName: siteConfig.name,
      locale: "es_CO",
      type: "website",
      images: [
        {
          url: siteConfig.socialImage,
          width: 1200,
          height: 630,
          alt: `${siteConfig.name} - Fotografía y video en Pereira`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [siteConfig.socialImage],
    },
  };
}
