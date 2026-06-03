import SectionLabel from "../components/SectionLabel";

const PORTRAIT =
  "https://images.unsplash.com/photo-1524504259109-ddd837233694?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

const MEASUREMENTS = [
  { label: "Taille", value: "177 cm" },
  { label: "Buste", value: "82 cm" },
  { label: "Tour de taille", value: "60 cm" },
  { label: "Tour de hanches", value: "89 cm" },
  { label: "Pointure", value: "39 EU" },
  { label: "Yeux", value: "Gris-vert" },
  { label: "Cheveux", value: "Châtain naturel" },
  { label: "Peau", value: "Claire — Fitzpatrick I-II" },
];

const EXPERIENCE = [
  "Éditorial",
  "Défilé",
  "Beauté",
  "Catalogue",
  "Publicité",
  "Lookbook",
];

export default function Profil() {
  return (
    <section className="min-h-screen px-6 pt-24 lg:px-16 lg:pt-32 pb-16">
      <div className="grid grid-cols-1 lg:grid-cols-[40%_60%] gap-10 lg:gap-16">
        {/* GAUCHE — portrait + légende */}
        <div className="flex flex-col items-end">
          <img
            src={PORTRAIT}
            alt="Camille Dumont"
            className="w-full lg:w-2/3 aspect-3/4 object-cover"
          />
          <p className="mt-4 font-serif italic text-sm text-ivory/40">
            Photo : John Doe · Studio Lumière, Paris, Mars 2026
          </p>
        </div>

        {/* DROITE — la fiche */}
        <div>
          <SectionLabel>Fiche modèle</SectionLabel>
          <h1 className="font-serif text-4xl lg:text-6xl my-8">
            Camille <span className="italic">Dumont</span>
          </h1>
          <div className="mt-12 max-w-lg">
            {MEASUREMENTS.map((m) => (
              <div
                key={m.label}
                className="flex justify-between border-b border-ivory/10 py-4"
              >
                <span className="uppercase tracking-widest text-xs text-ivory/50">
                  {m.label}
                </span>
                <span className="text-ivory">{m.value}</span>
              </div>
            ))}
          </div>
          {/* expérience (chips) */}
          <div className="mt-12">
            <p className="text-gold uppercase tracking-[0.25em] text-sm mb-4">
              Expérience
            </p>
            <div className="flex flex-wrap gap-2">
              {EXPERIENCE.map((e) => (
                <span
                  key={e}
                  className="bg-ivory/10 px-4 py-2 text-ivory/60 uppercase tracking-widest text-xs"
                >
                  {e}
                </span>
              ))}
            </div>
          </div>
          <div className="mt-12">
            <p className="text-gold uppercase tracking-[0.25em] text-sm mb-4">
              Langues
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="bg-ivory/10 px-4 py-2 text-ivory/60 uppercase tracking-widest text-xs">
                Français
              </span>
              <span className="bg-ivory/10 px-4 py-2 text-ivory/60 uppercase tracking-widest text-xs">
                Anglais
              </span>
              <span className="bg-ivory/10 px-4 py-2 text-ivory/60 uppercase tracking-widest text-xs">
                Espagnol
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
