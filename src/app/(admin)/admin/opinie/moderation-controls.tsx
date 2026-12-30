import React from "react";
import type { ReviewStatus } from "@/lib/reviews/contract";
import { moderateReview } from "./actions";

export function ReviewModerationControls({ id, status }: {id: string; status: ReviewStatus}) {
  const options: {to: ReviewStatus; label: string; primary?: boolean}[] = [
    {to: "published", label: "Opublikuj", primary: true},
    {to: "rejected", label: status === "published" ? "Wycofaj i odrzuć" : "Odrzuć"},
    {to: "pending", label: "Przenieś do oczekujących"},
  ];
  return (
    <div style={{display:"flex",flexWrap:"wrap",alignItems:"center",gap:"0.5rem"}}>
      {options.filter(option => option.to !== status).map(option => (
        // Osobny formularz dla każdej decyzji: Server Action nie zależy od
        // przekazania name/value klikniętego przycisku przez przeglądarkę.
        <form key={option.to} action={moderateReview} style={{margin:0}}>
          <input type="hidden" name="id" value={id} />
          <input type="hidden" name="from" value={status} />
          <input type="hidden" name="to" value={option.to} />
          <button type="submit" className={option.primary ? undefined : "btn-ghost"}>{option.label}</button>
        </form>
      ))}
    </div>
  );
}
