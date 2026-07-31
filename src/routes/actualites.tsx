import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/actualites")({
  head: () => ({
    meta: [
      { title: "Actualités Hajj & Omra 2026 — Soudou Baaba" },
      {
        name: "description",
        content:
          "Actualités du pèlerinage : dates du Hajj, ouverture des visas Omra, nouveautés de La Mecque et informations pratiques publiées par l'agence Soudou Baaba.",
      },
      { property: "og:title", content: "Actualités du pèlerinage — Soudou Baaba" },
      {
        property: "og:description",
        content: "Dates, visas, conseils pratiques : les dernières informations sur le Hajj et la Omra.",
      },
      { property: "og:url", content: "/actualites" },
      { property: "og:type", content: "article" },
    ],
    links: [{ rel: "canonical", href: "/actualites" }],
  }),
  component: Actualites,
});

const articles = [
  {
    date: "12 juillet 2026",
    tag: "Hajj",
    title: "Hajj 2027 : ouverture des inscriptions et quotas",
    text: "Les premières places pour la saison du Hajj sont désormais ouvertes. Les dossiers sont traités par ordre d'arrivée en raison des quotas fixés par les autorités saoudiennes.",
  },
  {
    date: "28 juin 2026",
    tag: "Omra",
    title: "Omra du Ramadan : programmes 10, 15 et 20 jours",
    text: "Nos formules Ramadan incluent l'hébergement à proximité immédiate de Masjid al-Haram, les i'tikaf encadrés et les repas de rupture du jeûne.",
  },
  {
    date: "05 juin 2026",
    tag: "Formalités",
    title: "Visa de pèlerinage : les pièces à préparer",
    text: "Passeport valide six mois, carnet de vaccination à jour, photos récentes : notre équipe vérifie chaque dossier avant dépôt afin d'éviter tout retard.",
  },
  {
    date: "19 mai 2026",
    tag: "La Mecque",
    title: "Nouvelles extensions du Haram et circulation des pèlerins",
    text: "Les travaux d'agrandissement de la Grande Mosquée modifient certains accès. Nos guides adaptent les itinéraires de groupe pour limiter les temps d'attente.",
  },
];

function Actualites() {
  return (
    <>
      <header className="border-b border-border bg-ivory">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <p className="eyebrow">Informations</p>
          <h1 className="mt-3 font-display text-4xl text-primary rule-gold md:text-5xl">
            Actualités du pèlerinage
          </h1>
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Dates officielles, formalités, conseils de préparation et nouvelles de La Mecque et de
            Médine : retrouvez ici toutes les informations utiles avant votre départ.
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-4xl px-6 py-16">
        <div className="divide-y divide-border">
          {articles.map((a) => (
            <article key={a.title} className="py-10 first:pt-0">
              <div className="flex items-center gap-4 text-xs uppercase tracking-widest text-muted-foreground">
                <span className="text-gold">{a.tag}</span>
                <time>{a.date}</time>
              </div>
              <h2 className="mt-3 font-display text-2xl text-primary md:text-3xl">{a.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{a.text}</p>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
