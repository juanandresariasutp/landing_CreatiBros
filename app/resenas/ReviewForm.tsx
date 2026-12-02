"use client";

import { useEffect, useRef, useState } from "react";
import { useFormState, useFormStatus } from "react-dom";
import { Star } from "lucide-react";
import { publishReview, type ReviewFormState } from "./actions";

const initialState: ReviewFormState = { status: "idle", message: "" };
const fieldClass = "mt-2 w-full rounded-xl border border-cb-purple/25 bg-cb-white px-4 py-3 text-cb-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-cb-purple dark:border-white/20 dark:bg-cb-dark dark:text-cb-white dark:focus-visible:outline-cb-yellow";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className="rounded-full bg-cb-yellow px-6 py-3 font-semibold text-cb-dark transition-colors hover:bg-cb-cream disabled:opacity-60">
      {pending ? "Publicando…" : "Publicar reseña"}
    </button>
  );
}

export function ReviewForm() {
  const [state, action] = useFormState(publishReview, initialState);
  const [rating, setRating] = useState(0);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.status === "success") {
      formRef.current?.reset();
      setRating(0);
    }
  }, [state]);

  return (
    <form action={action} ref={formRef} className="space-y-5">
      <label className="block text-sm font-medium">
        Nombre
        <input name="name" autoComplete="name" required minLength={2} maxLength={80} className={fieldClass} />
      </label>
      <fieldset>
        <legend className="text-sm font-medium">Calificación</legend>
        <div className="mt-1 flex flex-wrap gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <label key={star} className="cursor-pointer">
              <input
                className="peer sr-only"
                type="radio"
                name="rating"
                value={star}
                checked={rating === star}
                onChange={() => setRating(star)}
                required
              />
              <span className="sr-only">{star} {star === 1 ? "estrella" : "estrellas"}</span>
              <span className="grid h-11 w-11 place-items-center rounded-lg peer-focus-visible:ring-2 peer-focus-visible:ring-cb-purple dark:peer-focus-visible:ring-cb-yellow">
                <Star aria-hidden="true" className={`h-7 w-7 ${star <= rating ? "fill-cb-yellow text-cb-navy dark:text-cb-yellow" : "text-cb-navy/60 dark:text-white/60"}`} />
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <label className="block text-sm font-medium">
        Comentario
        <textarea name="message" required minLength={10} maxLength={1000} rows={5} className={fieldClass} />
      </label>
      <input name="website" type="hidden" value="" />
      <p className="text-sm text-cb-dark/70 dark:text-cb-white/75">Tu nombre, calificación y comentario serán públicos.</p>
      <SubmitButton />
      {state.message && (
        <p role={state.status === "error" ? "alert" : "status"} className="text-sm font-medium">
          {state.message}
        </p>
      )}
    </form>
  );
}
