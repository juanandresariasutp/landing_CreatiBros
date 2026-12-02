export type Review = {
  id: string;
  name: string;
  rating: number;
  message: string;
  created_at: string;
};

const url = process.env.SUPABASE_URL;
const secret = process.env.SUPABASE_SECRET_KEY;
export const reviewsConfigured = Boolean(url && secret);

async function reviewsRequest(path: string, body?: Record<string, unknown>) {
  if (!url || !secret) throw new Error("Almacenamiento de reseñas sin configurar");

  const response = await fetch(new URL(`/rest/v1/${path}`, url), {
    method: body ? "POST" : "GET",
    headers: {
      apikey: secret,
      "Content-Type": "application/json",
    },
    body: body ? JSON.stringify(body) : undefined,
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  });

  if (!response.ok) throw new Error(`Error en la base de reseñas (${response.status})`);
  return response.json();
}

export const reviewsPerPage = 12;

export async function listReviews(page: number): Promise<Review[]> {
  const query = new URLSearchParams({
    select: "id,name,rating,message,created_at",
    order: "created_at.desc,id.desc",
    limit: String(reviewsPerPage + 1),
    offset: String((page - 1) * reviewsPerPage),
  });
  return reviewsRequest(`reviews?${query}`);
}

export async function saveReview(name: string, rating: number, message: string, submissionKey: string): Promise<boolean> {
  return reviewsRequest("rpc/publish_review", {
    p_name: name,
    p_rating: rating,
    p_message: message,
    p_submission_key: submissionKey,
  });
}
