import { createFileRoute, Link } from "@tanstack/react-router";
import pelerins from "../assets/pelerins.jpg";
import logoAsb from "../assets/logo-asb.jpeg.asset.json";
import pdg from "../assets/pdg.jpeg.asset.json";
import pdgDecoration from "../assets/pdg-decoration.jpeg.asset.json";

export const Route = createFileRoute("/a-propos")({
  head: () => ({
    meta: [
      { title: "À propos de Soudou Baaba — Agence de pèlerinage à La Mecque" },
      {
        name: "description",
        content:
          "Découvrez Soudou Baaba : agence de voyage dédiée au Hajj et à la Omra, son équipe, ses valeurs et sa méthode d'organisation des pèlerinages à La Mecque.",
      },
      { property: "og:title", content: "À propos — Soudou Baaba" },
      {
        property: "og:description",
        content: "Une agence spécialisée dans le pèlerinage, l'accompagnement et la transparence.",
      },
      { property: "og:url", content: "/a-propos" },
    ],
    links: [{ rel: "canonical", href: "/a-propos" }],
  }),
  component: APropos,
});

const valeurs = [
  {
    title: "Transparence",
    text: "Chaque formule est détaillée ligne par ligne : vol, hôtel, distance au Haram, repas, transferts. Aucun frais caché.",
  },
  {
    title: "Rigueur logistique",
    text: "Nos partenaires hôteliers et transporteurs sont visités et évalués avant chaque saison de pèlerinage.",
  },
  {
    title: "Accompagnement spirituel",
    text: "Des guides qualifiés expliquent les rites du Hajj et de la Omra avant le départ et sur place.",
  },
];

function APropos() {
  return (
    <>
      <header className="border-b border-border bg-ivory">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-8 px-6 py-16 md:flex-row md:items-center">
          <img
            src={logoAsb.url}
            alt="Logo de l'Agence Soudou Baaba (ASB), spécialiste du Hajj et de la Omra"
            width={160}
            height={160}
            className="h-32 w-32 object-contain md:h-40 md:w-40"
          />
          <div>
            <p className="eyebrow">Notre agence</p>
            <h1 className="mt-3 font-display text-4xl text-primary rule-gold md:text-5xl">
              Soudou Baaba, au service des pèlerins
            </h1>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              Agence de voyage basée à Bobo-Dioulasso, près de la Place de la Femme (Burkina Faso).
            </p>
          </div>
        </div>
      </header>


      <section className="mx-auto grid max-w-6xl items-start gap-12 px-6 py-16 md:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl text-primary">Notre histoire</h2>
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
            Soudou Baaba est née de l&apos;expérience de voyageurs et d&apos;organisateurs qui ont
            constaté combien un pèlerinage mal préparé peut peser sur la sérénité du fidèle. Depuis
            plus de dix ans, nous consacrons notre métier à un seul objectif : permettre à chaque
            pèlerin de se concentrer sur son adoration, pendant que nous prenons en charge la
            logistique.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            De la constitution du dossier de visa à l&apos;accueil à l&apos;aéroport de Jeddah, en
            passant par le choix des hôtels proches de Masjid al-Haram, nos équipes suivent chaque
            groupe personnellement. Nous travaillons également avec des imams et guides francophones
            afin que les rites — ihram, tawaf, sa&apos;i, station d&apos;Arafat — soient accomplis
            dans les meilleures conditions.
          </p>
          <Link to="/contact" className="btn-primary mt-8">
            Parler à un conseiller
          </Link>
        </div>
        <img
          src={pelerins}
          alt="Pèlerins accompagnés dans les galeries de la Grande Mosquée de La Mecque"
          width={1280}
          height={864}
          loading="lazy"
          className="w-full object-cover"
        />
      </section>

      <section className="bg-ivory">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="font-display text-3xl text-primary rule-gold">Nos valeurs</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {valeurs.map((v) => (
              <article key={v.title} className="border-t border-gold-soft pt-6">
                <h3 className="text-lg text-primary">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="font-display text-3xl text-primary rule-gold">Notre direction</h2>
        <div className="mt-10 grid gap-10 md:grid-cols-2">
          <figure>
            <img
              src={pdg.url}
              alt="Le PDG de l'Agence Soudou Baaba lors d'une rencontre officielle sur l'organisation du pèlerinage"
              width={880}
              height={1490}
              loading="lazy"
              className="w-full object-cover"
            />
            <figcaption className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Le Président Directeur Général de l&apos;Agence Soudou Baaba, engagé depuis plus de dix
              ans dans l&apos;organisation du Hajj et de la Omra.
            </figcaption>
          </figure>
          <figure>
            <img
              src={pdgDecoration.url}
              alt="Le PDG de l'Agence Soudou Baaba décoré par les autorités d'Arabie Saoudite"
              width={880}
              height={1490}
              loading="lazy"
              className="w-full object-cover"
            />
            <figcaption className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Notre PDG décoré par les autorités d&apos;Arabie Saoudite, en reconnaissance de la
              qualité de l&apos;accompagnement des pèlerins.
            </figcaption>
          </figure>
        </div>
      </section>
    </>

  );
}
