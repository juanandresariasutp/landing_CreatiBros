import Link from "next/link";
import { Star } from "lucide-react";
import { createPageMetadata } from "@/lib/seo";
import { ReviewForm } from "./ReviewForm";
import { listReviews, reviewsConfigured, reviewsPerPage, type Review } from "./reviews";

export const metadata = createPageMetadata({
  title: "Reseñas de clientes",
  description: "Lee reseñas de CreatiBros y comparte tu experiencia con nuestros servicios de fotografía y producción audiovisual.",
  path: "/resenas",
});

export const dynamic = "force-dynamic";

const dateFormatter = new Intl.DateTimeFormat("es-CO", {
  dateStyle: "medium",
  timeZone: "America/Bogota",
});

export default async function ReviewsPage({ searchParams }: { searchParams: { pagina?: string } }) {
  const requestedPage = Number(searchParams.pagina);
  const page = Number.isSafeInteger(requestedPage) && requestedPage > 0 && requestedPage <= 10000 ? requestedPage : 1;
  let reviews: Review[] = [];
  let available = reviewsConfigured;

  if (available) {
    try {
      reviews = await listReviews(page);
    } catch (error) {
      console.error("Error al consultar reseñas", error);
      available = false;
    }
  }

  return (
    <div className="bg-cb-white text-cb-dark dark:bg-cb-dark dark:text-cb-white">
      <header className="border-b border-cb-purple/20 bg-gradient-to-br from-cb-cream to-cb-purple/10 px-4 py-12 dark:from-cb-navy/40 dark:to-cb-dark sm:px-6 lg:py-16">
        <div className="mx-auto max-w-6xl">
          <h1 className="font-arsenica text-4xl font-bold sm:text-5xl">Reseñas de clientes</h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-cb-dark/75 dark:text-cb-white/80">
            Conoce cómo otras personas vivieron su experiencia con CreatiBros. Si trabajamos juntos, cuéntanos cómo te fue.
          </p>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start lg:py-14">
        <section aria-labelledby="reviews-list">
          <h2 id="reviews-list" className="mb-5 font-arsenica text-2xl font-bold">Experiencias con CreatiBros</h2>
          {!available && <p>Las reseñas no están disponibles en este momento.</p>}
          {available && !reviews.length && <p>{page === 1 ? "Aún no hay reseñas. Puedes publicar la primera." : "No hay reseñas en esta página."}</p>}
          <ul className="space-y-4">
            {reviews.slice(0, reviewsPerPage).map((review) => (
              <li key={review.id} className="rounded-2xl border border-cb-purple/15 bg-white p-5 dark:border-white/10 dark:bg-white/5">
                <article>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="break-all font-semibold">{review.name}</h3>
                    <time className="text-sm text-cb-dark/65 dark:text-cb-white/70" dateTime={review.created_at}>{dateFormatter.format(new Date(review.created_at))}</time>
                  </div>
                  <div className="my-2 flex gap-1" role="img" aria-label={`${review.rating} de 5 estrellas`}>
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} aria-hidden="true" className={`h-4 w-4 text-cb-navy dark:text-cb-yellow ${star <= review.rating ? "fill-cb-yellow" : ""}`} />
                    ))}
                  </div>
                  <p className="whitespace-pre-wrap break-words text-sm leading-relaxed">{review.message}</p>
                </article>
              </li>
            ))}
          </ul>
          {available && (page > 1 || reviews.length > reviewsPerPage) && (
            <nav aria-label="Páginas de reseñas" className="mt-6 flex flex-wrap gap-5 text-sm font-semibold text-cb-navy dark:text-cb-yellow">
              {page > 1 && <Link href={page === 2 ? "/resenas" : `/resenas?pagina=${page - 1}`}>Reseñas más recientes</Link>}
              {reviews.length > reviewsPerPage && <Link href={`/resenas?pagina=${page + 1}`}>Reseñas anteriores</Link>}
            </nav>
          )}
        </section>

        <section aria-labelledby="review-form" className="rounded-2xl border border-cb-purple/20 bg-cb-cream p-5 dark:border-white/10 dark:bg-white/5 sm:p-6">
          <h2 id="review-form" className="mb-5 font-arsenica text-2xl font-bold">Deja tu reseña</h2>
          {available ? <ReviewForm /> : <p className="text-sm">Por ahora el formulario está deshabilitado.</p>}
        </section>
      </div>
    </div>
  );
}
