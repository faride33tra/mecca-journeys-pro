import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Phone, MapPin } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Réservez votre pèlerinage | Soudou Baaba" },
      {
        name: "description",
        content:
          "Contactez l'agence Soudou Baaba pour organiser votre Hajj ou votre Omra à La Mecque : téléphone, e-mail et formulaire de demande de devis.",
      },
      { property: "og:title", content: "Contact — Soudou Baaba" },
      {
        property: "og:description",
        content: "Nos conseillers vous répondent pour préparer votre voyage à La Mecque et Médine.",
      },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Contact,
});

function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <>
      <header className="border-b border-border bg-ivory">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <p className="eyebrow">Nous écrire</p>
          <h1 className="mt-3 font-display text-4xl text-primary rule-gold md:text-5xl">Contact</h1>
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Une question sur une formule, les dates de départ ou les formalités de visa ? Nos
            conseillers vous répondent sous 24 heures ouvrées.
          </p>
        </div>
      </header>

      <section className="mx-auto grid max-w-6xl gap-14 px-6 py-16 md:grid-cols-2">
        <div>
          <h2 className="font-display text-2xl text-primary">Coordonnées</h2>
          <ul className="mt-6 space-y-5 text-sm text-muted-foreground">
            <li className="flex gap-3">
              <Phone size={18} className="mt-0.5 text-gold" />
              <a href="tel:+22675023388">+226 75 02 33 88</a>
            </li>
            <li className="flex gap-3">
              <Mail size={18} className="mt-0.5 text-gold" />
              <a href="mailto:contact@soudoubaaba.com">contact@soudoubaaba.com</a>
            </li>
            <li className="flex gap-3">
              <MapPin size={18} className="mt-0.5 text-gold" />
              <span>Bobo-Dioulasso, près de la Place de la Femme, Burkina Faso</span>
            </li>
          </ul>
          <p className="mt-8 text-sm leading-relaxed text-muted-foreground">
            Horaires d&apos;ouverture : du lundi au samedi, 9h — 18h. Rendez-vous en agence sur
            demande pour la constitution de votre dossier de pèlerinage.
          </p>
        </div>

        <form
          className="space-y-5"
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
        >
          <h2 className="font-display text-2xl text-primary">Demande de devis</h2>
          <div>
            <label htmlFor="nom" className="text-xs uppercase tracking-widest text-muted-foreground">
              Nom complet
            </label>
            <input
              id="nom"
              required
              className="mt-2 w-full border border-input bg-card px-4 py-3 text-sm outline-none focus:border-gold"
            />
          </div>
          <div>
            <label
              htmlFor="email"
              className="text-xs uppercase tracking-widest text-muted-foreground"
            >
              E-mail
            </label>
            <input
              id="email"
              type="email"
              required
              className="mt-2 w-full border border-input bg-card px-4 py-3 text-sm outline-none focus:border-gold"
            />
          </div>
          <div>
            <label
              htmlFor="formule"
              className="text-xs uppercase tracking-widest text-muted-foreground"
            >
              Formule souhaitée
            </label>
            <select
              id="formule"
              className="mt-2 w-full border border-input bg-card px-4 py-3 text-sm outline-none focus:border-gold"
            >
              <option>Omra Essentielle</option>
              <option>Omra Confort</option>
              <option>Hajj Premium</option>
              <option>Autre demande</option>
            </select>
          </div>
          <div>
            <label
              htmlFor="message"
              className="text-xs uppercase tracking-widest text-muted-foreground"
            >
              Message
            </label>
            <textarea
              id="message"
              rows={5}
              className="mt-2 w-full border border-input bg-card px-4 py-3 text-sm outline-none focus:border-gold"
            />
          </div>
          <button type="submit" className="btn-primary">
            Envoyer ma demande
          </button>
          {sent && (
            <p className="text-sm text-gold" role="status">
              Merci, votre demande a bien été prise en compte. Nous vous recontactons rapidement.
            </p>
          )}
        </form>
      </section>
    </>
  );
}
