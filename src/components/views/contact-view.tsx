import Link from "next/link";
import { getUi, routePath, type Locale } from "@/lib/i18n";
import { contact } from "@/lib/site";

export function ContactView({ locale }: { locale: Locale }) {
  const ui = getUi(locale).contact;
  const mailto = `mailto:${contact.email}?subject=${encodeURIComponent(ui.mailSubject)}`;
  const wa = `https://wa.me/${contact.whatsappDigits}?text=${encodeURIComponent(ui.whatsappText)}`;
  return (
    <main className="page">
      <h1>{ui.title}</h1>
      <section>
        <p>{ui.intro}</p>
        <ul className="contact-list">
          <li>{ui.email}: <a href={mailto}>{contact.email}</a></li>
          <li>
            {ui.whatsapp}:{" "}
            <a href={wa} rel="noopener noreferrer" target="_blank">{contact.whatsappDisplay}</a>
          </li>
          <li>
            {ui.facebook}:{" "}
            <a href={contact.facebook} rel="noopener noreferrer" target="_blank">{ui.facebookLink}</a>
          </li>
          {contact.instagram && (
            <li>
              {ui.instagram}:{" "}
              <a href={contact.instagram} rel="noopener noreferrer" target="_blank">{ui.instagramLink}</a>
            </li>
          )}
        </ul>
      </section>
      <section>
        <p>
          {ui.formIntro} <Link href={routePath("booking", locale)}>{ui.formLink}</Link>. {ui.formNote}
        </p>
      </section>
    </main>
  );
}
