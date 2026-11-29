import type { Metadata } from "next";
import Link from "next/link";
import { contact } from "@/lib/site";

export const metadata: Metadata = { title: "Kontakt", description: "Kontakt w sprawie pobytu w Sunrise Apartment Batumi." };

export default function ContactPage() {
  const mailto = `mailto:${contact.email}?subject=${encodeURIComponent(contact.mailSubject)}`;
  const wa = `https://wa.me/${contact.whatsappDigits}?text=${encodeURIComponent(contact.whatsappText)}`;
  return (
    <main className="page">
      <h1>Kontakt</h1>
      <section>
        <p>Masz pytania o apartament lub termin? Napisz do nas.</p>
        <ul className="contact-list">
          <li>E-mail: <a href={mailto}>{contact.email}</a></li>
          <li>
            WhatsApp:{" "}
            <a href={wa} rel="noopener noreferrer" target="_blank">{contact.whatsappDisplay}</a>
          </li>
          <li>
            Facebook:{" "}
            <a href={contact.facebook} rel="noopener noreferrer" target="_blank">profil Sunrise Apartment Batumi</a>
          </li>
          {contact.instagram && (
            <li>
              Instagram:{" "}
              <a href={contact.instagram} rel="noopener noreferrer" target="_blank">nasz profil</a>
            </li>
          )}
        </ul>
      </section>
      <section>
        <p>
          Wolisz od razu zapytać o konkretny termin? Skorzystaj z <Link href="/rezerwacja">formularza zapytania</Link>.
          Wysłanie formularza nie jest potwierdzoną rezerwacją.
        </p>
      </section>
    </main>
  );
}
