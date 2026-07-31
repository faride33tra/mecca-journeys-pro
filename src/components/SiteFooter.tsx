import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border bg-secondary">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl text-primary">Soudou Baaba</p>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Agence de voyage spécialisée dans l&apos;organisation du Hajj et de la Omra à La Mecque
            et Médine. Accompagnement complet, encadrement religieux et logistique maîtrisée.
          </p>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-primary">Navigation</h2>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>
              <Link to="/">Accueil</Link>
            </li>
            <li>
              <Link to="/actualites">Actualités</Link>
            </li>
            <li>
              <Link to="/a-propos">À propos</Link>
            </li>
            <li>
              <Link to="/tarifs">Tarifs</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-primary">Contact</h2>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>
              <a href="tel:+22675023388">+226 75 02 33 88</a>
            </li>
            <li>
              <a href="mailto:contact@soudoubaaba.com">contact@soudoubaaba.com</a>
            </li>
            <li>Bobo-Dioulasso, près de la Place de la Femme — Burkina Faso</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border py-5 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Soudou Baaba — Hajj, Omra et voyages spirituels.
      </div>
    </footer>
  );
}
