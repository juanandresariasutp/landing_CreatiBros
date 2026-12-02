"use server";

import { createHmac } from "node:crypto";
import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { saveReview } from "./reviews";

export type ReviewFormState = { status: "idle" | "error" | "success"; message: string };

export async function publishReview(_: ReviewFormState, form: FormData): Promise<ReviewFormState> {
  const name = String(form.get("name") ?? "").trim();
  const rating = Number(form.get("rating"));
  const message = String(form.get("message") ?? "").trim();
  if (form.get("website") || name.length < 2 || name.length > 80 ||
      !Number.isInteger(rating) || rating < 1 || rating > 5 ||
      message.length < 10 || message.length > 1000) {
    return { status: "error", message: "Escribe tu nombre, elige de 1 a 5 estrellas y deja un comentario de 10 a 1000 caracteres." };
  }

  const secret = process.env.SUPABASE_SECRET_KEY;
  if (!secret) return { status: "error", message: "Las reseñas no están disponibles en este momento." };

  const ip = headers().get("x-vercel-forwarded-for")?.split(",")[0]?.trim() || "local";
  const submissionKey = createHmac("sha256", secret).update(ip).digest("hex");

  try {
    if (!(await saveReview(name, rating, message, submissionKey))) {
      return { status: "error", message: "Espera un minuto antes de publicar otra reseña." };
    }
  } catch (error) {
    console.error("Error al publicar una reseña", error);
    return { status: "error", message: "No pudimos publicar tu reseña. Inténtalo de nuevo en unos minutos." };
  }

  revalidatePath("/resenas");
  return { status: "success", message: "Tu reseña ya está publicada. ¡Gracias por compartir tu experiencia!" };
}
