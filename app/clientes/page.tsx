import Image from "next/image";
import Link from "next/link";
import { TrendingUp, Users, Target } from "lucide-react";
import { buildImageUrl } from "@/lib/cloudinary";
import { getImagesFromFolder } from "@/lib/cloudinary-actions";
import { ScrollAnimator } from "@/components/ScrollAnimator";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Contenido para marcas y manejo de redes en Pereira",
  description:
    "Ayudamos a marcas del Eje Cafetero con fotografía comercial, videos profesionales, contenido digital y manejo estratégico de redes sociales.",
  path: "/clientes",
  keywords: ["manejo de redes sociales Pereira", "contenido para marcas", "fotografía comercial Pereira", "agencia creativa Pereira"],
});

export const revalidate = 300;

type Client = {
  name: string;
  type: string;
  category: string;
  description: string;
  image?: string;
  instagram?: string;
  photoId?: string;
  logoOnWhite?: boolean;
};

const clientCards: Client[] = [
  {
    name: "Servimotos Auteco",
    type: "Motocicletas y repuestos",
    category: "Motocicletas",
    description: "Venta de motocicletas y repuestos en Pereira.",
    instagram: "servimotosautecopereira",
    photoId: "servimotos-auteco",
  },
  {
    name: "Domicilios Express",
    type: "App de domicilios",
    category: "Domicilios",
    description: "App para hacer pedidos a restaurantes y tiendas en Santa Rosa de Cabal.",
    instagram: "domiciliosexpress.src",
    photoId: "domicilios-express",
  },
  {
    name: "Danimy",
    type: "Micropigmentación natural",
    category: "Belleza y bienestar",
    description: "Especialista en micropigmentación de cejas y labios en Pereira, con un enfoque en acabados naturales.",
    instagram: "soydanimy",
    photoId: "danimy",
  },
  {
    name: "Dulcette Colombia",
    instagram: "dulcettecolombia",
    type: "Tortas y Postres",
    category: "Gastronomía",
    description: "Dulzura hecha arte. Cada postre merece ser fotografiado y compartido.",
    image: buildImageUrl("", "dulcette.jpg"),
  },
  {
    name: "Ascensus",
    type: "Preparación para el ICFES",
    category: "Educación",
    description: "PreICFES intensivo y grupos de estudio para estudiantes que se preparan para la prueba Saber 11.",
    instagram: "preicfes_ascensus",
    photoId: "ascensus",
    logoOnWhite: true,
  },
  {
    name: "Carrera Río Caña",
    instagram: "carrera.riocana",
    type: "Evento Deportivo",
    category: "Deportes",
    description: "La adrenalina y el espíritu competitivo capturados en cada fotograma.",
    image: buildImageUrl("", "carrera.jpg"),
  },
  {
    name: "Correcaminos Viajes",
    instagram: "correcaminos.viajes",
    type: "Agencia de Viajes",
    category: "Viajes y Turismo",
    description: "Destinos soñados hechos accesibles. Inspiramos viajes a través de imágenes.",
    image: buildImageUrl("", "correcaminos.jpg"),
  },
  {
    name: "Lucho Entrenador",
    instagram: "lucho.entrenador",
    type: "Personal Trainer",
    category: "Deportes",
    description: "Transformación y disciplina. El viaje del fitness merecía ser documentado.",
    image: buildImageUrl("", "lucho.jpg"),
  },
  {
    name: "Faroles Plaza",
    instagram: "faroles.plaza",
    type: "Mall de Comidas",
    category: "Gastronomía",
    description: "Los mejores espacios gastronómicos reunidos en un solo lugar. Capturamos la esencia del sabor.",
    image: buildImageUrl("", "faroles.jpg"),
  },
  {
    name: "Zabroxo el Original",
    instagram: "zabroxoeloriginal",
    type: "Restaurante",
    category: "Gastronomía",
    description: "Cocina auténtica con un toque especial. Cada plato es una obra maestra visual.",
    image: buildImageUrl("", "zabroxo.png"),
  },
  {
    name: "Bran Medina Tattoo",
    instagram: "bran.arttattoo_",
    type: "Tattoos Store",
    category: "Tatuajes y Arte",
    description: "Arte tatuado. Cada diseño es una historia que merece ser retratada perfectamente.",
    image: buildImageUrl("", "bran-tattoo.jpg"),
  },
  {
    name: "Aeternum",
    instagram: "_aeternum_official",
    type: "Boutique",
    category: "Tienda de Ropa",
    description: "Moda y elegancia redefinida. Cada pieza brilla con nuestro toque visual.",
    image: buildImageUrl("", "aeternum.jpg"),
  },
];

export default async function ClientesPage() {
  const [nestedPhotos, rootPhotos] = await Promise.all([
    getImagesFromFolder("clientes/tarjetas", "asset_folder"),
    getImagesFromFolder("tarjetas", "asset_folder"),
  ]);
  const clientPhotos = [...nestedPhotos, ...rootPhotos];
  const clients = clientCards.map(({ photoId, ...client }) => ({
    ...client,
    image: photoId
      ? clientPhotos.find((photo) => photo.publicId.split("/").pop() === photoId)?.url
      : client.image,
  }));

  const clientesHeroBg = buildImageUrl("", "hero-clientes.jpg");
  const clientesCtaBgCandidates = [
    buildImageUrl("", "cta-clientes.jpg"),
    buildImageUrl("", "cta-clientes.png"),
    buildImageUrl("", "cta-clientes.webp"),
    buildImageUrl("clientes", "cta-clientes.jpg"),
    buildImageUrl("clientes", "cta-clientes.png"),
    buildImageUrl("clientes", "cta-clientes.webp"),
    buildImageUrl("", "cta-clientes"),
    buildImageUrl("clientes", "cta-clientes"),
  ];

  return (
    <main className="bg-cb-white dark:bg-cb-dark min-h-screen text-cb-dark dark:text-cb-white transition-colors duration-300">
      
      {/* 1. Hero Section - Enfoque en Autoridad y Confianza */}
      <section className="relative overflow-hidden border-b border-cb-white/10 min-h-[calc(100svh-80px)] flex items-center">
        <div className="absolute inset-0 z-0">
          <Image
            src={clientesHeroBg}
            alt="Clientes Creatibros"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-cb-dark/85" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-20 lg:py-32 text-center text-cb-white">
          <ScrollAnimator animation="fadeInUp" className="max-w-4xl mx-auto">
          <p className="text-cb-yellow font-semibold tracking-[0.2em] uppercase text-sm mb-6 flex items-center justify-center gap-4">
            <span className="w-12 h-px bg-cb-yellow"></span>
            Casos de Éxito
            <span className="w-12 h-px bg-cb-yellow"></span>
          </p>
          <h1 className="font-arsenica text-5xl md:text-7xl font-bold leading-tight mb-8">
            Marcas que confían en <br className="hidden md:block"/> nuestra <span className="text-cb-yellow italic">visión</span>
          </h1>
          <p className="text-xl text-cb-white/90 leading-relaxed max-w-2xl mx-auto mb-10">
            Hemos tenido el privilegio de impulsar marcas locales creando fotografías y videos profesionales que no solo se ven increíbles, sino que <strong>venden y conectan</strong>.
          </p>
          </ScrollAnimator>
        </div>
      </section>

      {/* 2. Grid de Empresas Clientes */}
      <section className="py-24 lg:py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollAnimator animation="fadeInUp" className="mb-16">
          <h2 className="font-arsenica text-4xl lg:text-5xl font-bold mb-6">Empresas que impulsamos</h2>
          <div className="w-24 h-1 bg-cb-purple rounded-full"></div>
        </ScrollAnimator>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {clients.map((client, idx) => (
            <ScrollAnimator
              key={client.name}
              animation={idx % 2 === 0 ? "fadeInLeft" : "fadeInRight"}
              delay={idx * 70 + 60}
            >
            <div className="group flex flex-col rounded-2xl overflow-hidden bg-white dark:bg-cb-navy/30 border border-cb-dark/5 dark:border-white/10 hover:border-cb-purple/50 dark:hover:border-cb-purple/50 shadow-md hover:shadow-xl transition-all duration-300">
              {/* Imagen */}
              <div className={`relative aspect-video overflow-hidden ${client.logoOnWhite ? "bg-white" : "bg-cb-dark"}`}>
                {client.image ? (
                  <>
                    <Image
                      src={client.image}
                      alt={client.name}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className={client.logoOnWhite ? "object-contain p-5" : "object-cover transition-transform duration-500 group-hover:scale-110"}
                    />
                    {!client.logoOnWhite && (
                      <div className="absolute inset-0 bg-cb-dark/20 group-hover:bg-cb-dark/10 transition-colors duration-300" />
                    )}
                  </>
                ) : (
                  <div aria-hidden="true" className={`grid h-full place-items-center p-5 text-center text-xl font-bold ${client.logoOnWhite ? "text-cb-navy" : "bg-cb-navy text-cb-yellow"}`}>
                    {client.name}
                  </div>
                )}
              </div>

              {/* Contenido */}
              <div className="flex-1 flex flex-col p-5">
                {/* Nombre y tipo */}
                <div className="mb-3">
                  <h3 className="font-arsenica text-lg font-bold text-cb-dark dark:text-cb-white mb-1 line-clamp-1">
                    {client.name}
                  </h3>
                  <p className="text-sm font-medium text-cb-dark/70 dark:text-cb-white/70">
                    {client.type}
                  </p>
                </div>

                {/* Descripción */}
                <p className="text-sm text-cb-dark/80 dark:text-cb-white/70 mb-4 line-clamp-2 flex-grow">
                  {client.description}
                </p>

                {/* Badge de categoría */}
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-block text-xs font-semibold px-3 py-1.5 rounded-full bg-cb-purple/15 text-cb-purple dark:bg-cb-purple/20 dark:text-cb-lavender-light">
                    {client.category}
                  </span>
                  {client.instagram && (
                    <a
                      href={`https://www.instagram.com/${client.instagram}/`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Instagram de ${client.name} (abre en otra pestaña)`}
                      className="text-sm font-semibold text-cb-purple underline-offset-4 hover:underline focus-visible:underline dark:text-cb-yellow"
                    >
                      Ver Instagram
                    </a>
                  )}
                </div>
              </div>
            </div>
            </ScrollAnimator>
          ))}
        </div>
      </section>

      {/* 3. Sección de Marketing: ¿Por qué invertir en contenido visual? */}
      <section className="bg-cb-navy text-cb-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimator animation="fadeInUp" className="text-center mb-16">
            <h2 className="font-arsenica text-4xl lg:text-5xl font-bold mb-6">El impacto del buen contenido</h2>
            <p className="text-cb-lavender-light text-lg max-w-2xl mx-auto">Una estrategia visual liderada por profesionales transforma por completo cómo el mercado percibe tu empresa.</p>
          </ScrollAnimator>
          
          <div className="grid md:grid-cols-3 gap-10">
            <ScrollAnimator animation="fadeInLeft" delay={80}><div className="bg-white/5 p-8 rounded-3xl border border-white/10 hover:bg-white/10 transition-colors">
              <div className="w-14 h-14 bg-cb-purple rounded-2xl flex items-center justify-center mb-6">
                <Target className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 font-arsenica">Mayor Retención</h3>
              <p className="text-cb-lavender-light/80">
                Los videos profesionales logran captar la atención de tu audiencia en los primeros 3 segundos vitales en redes sociales.
              </p>
            </div></ScrollAnimator>
            
            <ScrollAnimator animation="fadeInUp" delay={160}><div className="bg-white/5 p-8 rounded-3xl border border-white/10 hover:bg-white/10 transition-colors">
              <div className="w-14 h-14 bg-cb-purple rounded-2xl flex items-center justify-center mb-6">
                <Users className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 font-arsenica">Construye Comunidad</h3>
              <p className="text-cb-lavender-light/80">
                Una estética cuidada y constante genera familiaridad y confianza, convirtiendo seguidores pasivos en clientes fieles.
              </p>
            </div></ScrollAnimator>
            
            <ScrollAnimator animation="fadeInRight" delay={240}><div className="bg-white/5 p-8 rounded-3xl border border-white/10 hover:bg-white/10 transition-colors">
              <div className="w-14 h-14 bg-cb-lavender-light rounded-2xl flex items-center justify-center mb-6">
                <TrendingUp className="w-7 h-7 text-cb-dark" />
              </div>
              <h3 className="text-2xl font-bold mb-4 font-arsenica text-cb-lavender-light">Incrementa Ventas</h3>
              <p className="text-cb-lavender-light/80">
                Está comprobado: las personas están dispuestas a pagar más por productos y servicios que se presentan con una calidad premium.
              </p>
            </div></ScrollAnimator>
          </div>
        </div>
      </section>

      {/* 4. CTA Final */}
      <section className="relative overflow-hidden pb-20 pt-16 text-center border-t border-cb-lavender-light/20 dark:border-white/10">
        <div
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{
            backgroundImage: clientesCtaBgCandidates.map((url) => `url(\"${url}\")`).join(", "),
          }}
        >
          <div className="absolute inset-0 bg-cb-dark/85" />
        </div>

        <ScrollAnimator animation="fadeInUp" className="relative z-10 max-w-3xl mx-auto px-4 text-cb-white">
          <h2 className="font-arsenica text-4xl md:text-5xl font-bold mb-8">
            ¿Quieres ser nuestro próximo caso de éxito?
          </h2>
          <Link 
            href="/#contacto" 
            className="inline-flex items-center gap-2 px-10 py-5 bg-cb-purple hover:bg-cb-navy text-white rounded-full font-bold transition-all duration-300 hover:scale-105 shadow-[0_10px_30px_rgba(134,132,255,0.4)] text-lg"
          >
            Hablemos de tu proyecto
          </Link>
        </ScrollAnimator>
      </section>

    </main>
  );
}
