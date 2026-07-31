import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";

export const Route = createFileRoute("/tarifs")({
  head: () => ({
    meta: [
      { title: "Tarifs Hajj et Omra — Formules et prix | Soudou Baaba" },
      {
        name: "description",
        content:
          "Tarifs et formules de pèlerinage à La Mecque : Omra économique, Omra confort et Hajj premium. Vols, hôtels près du Haram, visa et encadrement inclus.",
      },
      { property: "og:title", content: "Tarifs Hajj & Omra — Soudou Baaba" },
      {
        property: "og:description",
        content: "Trois formules claires pour votre pèlerinage, tout compris et sans frais cachés.",
      },
      { property: "og:url", content: "/tarifs" },
    ],
    links: [{ rel: "canonical", href: "/tarifs" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Formules de pèlerinage Soudou Baaba",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Omra Essentielle" },
            { "@type": "ListItem", position: 2, name: "Omra Confort" },
            { "@type": "ListItem", position: 3, name: "Hajj Premium" },
          ],
        }),
      },
    ],
  }),
  component: Tarifs,
});

const formules = [
  {
    name: "Omra Essentielle",
    price: "1 950 €",
    duration: "10 jours · La Mecque & Médine",
    features: [
      "Vol aller-retour + transferts",
      "Hôtel 3★ à 800 m du Haram",
      "Visa Omra et assurance",
      "Guide francophone en groupe",
      "Ziyara de Médine",
    ],
  },
  {
    name: "Omra Confort",
    price: "2 750 €",
    duration: "12 jours · La Mecque & Médine",
    featured: true,
    features: [
      "Vol direct + transferts privés",
      "Hôtel 4★ à 300 m du Haram",
      "Pension complète",
      "Groupe limité à 25 pèlerins",
      "Séances de préparation aux rites",
      "Assistance 24h/24 sur place",
    ],
  },
  {
    name: "Hajj Premium",
    price: "6 400 €",
    duration: "21 jours · Saison du Hajj",
    features: [
      "Vol direct classe confort",
      "Hôtel 5★ vue sur le Haram",
      "Tentes climatisées à Mina",
      "Encadrement religieux dédié",
      "Sacrifice (hadiya) organisé",
      "Accompagnement complet des rites",
    ],
  },
];

function Tarifs() {
  return (
    <>
      <header className="border-b border-border bg-ivory">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <p className="eyebrow">Nos formules</p>
          <h1 className="mt-3 font-display text-4xl text-primary rule-gold md:text-5xl">
            Tarifs Hajj &amp; Omra
          </h1>
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Des prix tout compris, détaillés et sans frais cachés. Les tarifs indiquent un prix par
            personne en chambre partagée et varient selon la saison et la disponibilité des hôtels.
          </p>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-8 md:grid-cols-3">
          {formules.map((f) => (
            <article
              key={f.name}
              className={`flex flex-col border p-8 ${
                f.featured ? "border-gold bg-card" : "border-border"
              }`}
            >
              {f.featured && <p className="eyebrow mb-3">Le plus demandé</p>}
              <h2 className="font-display text-2xl text-primary">{f.name}</h2>
              <p className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">
                {f.duration}
              </p>
              <p className="mt-6 font-display text-4xl text-gold">{f.price}</p>
              <ul className="mt-6 flex-1 space-y-3 text-sm text-muted-foreground">
                {f.features.map((x) => (
                  <li key={x} className="flex gap-3">
                    <Check size={16} className="mt-0.5 shrink-0 text-gold" />
                    <span>{x}</span>
                  </li>
                ))}
              </ul>
              <Link to="/contact" className="btn-outline mt-8">
                Demander ce programme
              </Link>
            </article>
          ))}
        </div>

        <p className="mt-10 text-xs leading-relaxed text-muted-foreground">
          Facilités de paiement possibles en plusieurs versements. Un acompte confirme la réservation
          et les places du Hajj sont attribuées dans la limite des quotas officiels.
        </p>
      </section>
    </>
  );
}
