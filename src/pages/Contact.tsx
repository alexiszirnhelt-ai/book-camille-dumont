import SectionLabel from "../components/SectionLabel";
import InfoBlock from "../components/InfoBlock";

const CLIENTS = [
  "Vogue Paris",
  "L'Oréal",
  "Sandro",
  "A.P.C.",
  "Jacquemus",
  "Ami Paris",
];

const LINKS = ["Instagram", "Models.com", "IMDb"];

export default function Contact() {
  return (
    <section className="min-h-screen px-6 pt-24 lg:px-16 lg:pt-32 pb-16">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-0">
        {/* GAUCHE — Agence */}
        <div className="lg:pr-16 space-y-8">
          <SectionLabel>Agence</SectionLabel>

          <h2 className="font-serif text-5xl lg:text-7xl leading-none">
            Lumière <span className="block italic">Paris</span>
          </h2>

          <InfoBlock label="Adresse">
            14 Rue du Faubourg Saint-Honoré
            <span className="block text-ivory/50">75008 Paris, France</span>
          </InfoBlock>

          <InfoBlock label="Booking">
            booking@lumiere-paris.com
            <span className="block">+33 1 42 65 00 10</span>
          </InfoBlock>

          <InfoBlock label="Directrice artistique">
            Isabelle Moreau
            <span className="block text-ivory/50">
              i.moreau@lumiere-paris.com
            </span>
          </InfoBlock>

          <div className="flex gap-8 pt-4 uppercase tracking-widest text-xs text-ivory/40">
            {LINKS.map((link) => (
              <a
                key={link}
                href="#"
                className="transition-colors hover:text-gold"
              >
                {link}
              </a>
            ))}
          </div>
        </div>

        {/* DROITE — Modèle */}
        <div className="border-t border-ivory/15 pt-8 lg:border-t-0 lg:border-l lg:pl-16 lg:pt-0 space-y-8">
          <SectionLabel>Modèle</SectionLabel>

          <h2 className="font-serif text-5xl lg:text-7xl leading-none">
            Camille <span className="block italic">Dumont</span>
          </h2>

          <InfoBlock label="Contact direct">
            camille.dumont.model@gmail.com
          </InfoBlock>

          <InfoBlock label="Réseaux">
            @camille.dumont
            <span className="block text-ivory/50">
              14 200 abonnés · Instagram
            </span>
          </InfoBlock>

          <InfoBlock label="Disponibilité">
            Disponible dès juin 2026
            <span className="block text-ivory/50">
              Déplacements France · Europe
            </span>
          </InfoBlock>

          <InfoBlock label="Clients récents">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-8 gap-y-2">
              {CLIENTS.map((client) => (
                <span key={client}>{client}</span>
              ))}
            </div>
          </InfoBlock>
        </div>
      </div>
    </section>
  );
}
