const COVER_PHOTO =
  "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

export default function Cover() {
  return (
    <section className="grid min-h-screen grid-cols-1 lg:grid-cols-[45%_55%]">
      <div className="relative">
        <img
          src={COVER_PHOTO}
          alt="Camille Dumont"
          className="h-[55vh] w-full object-cover lg:h-screen"
        />
        {/* le fondu : vers le bas sur mobile (empilé), vers la droite sur desktop */}
        <div className="absolute inset-0 bg-linear-to-b lg:bg-linear-to-r from-transparent via-transparent to-charcoal pointer-events-none" />
      </div>

      {/* DROITE — identité éditoriale */}
      <div className="relative flex flex-col px-6 lg:px-16">
        {/* Zone centrale : label + nom + ville/saison */}
        <div className="flex flex-1 flex-col justify-center space-y-6">
          <p className="text-gold uppercase tracking-[0.25em] text-sm">
            Nouveau visage
          </p>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl leading-none">
            Camille <span className="block italic text-gold">Dumont</span>
          </h1>
          <p className="text-ivory/50 uppercase tracking-widest text-xs">
            Paris · Barcelone · Saison 2026
          </p>
        </div>

        {/* Zone basse : barre des catégories */}
        <div className="flex justify-between border-t border-ivory/15 pt-6 pb-12">
          <span className="uppercase tracking-widest text-xs text-ivory/60">
            Éditorial
          </span>
          <span className="uppercase tracking-widest text-xs text-ivory/60">
            Haute couture
          </span>
          <span className="uppercase tracking-widest text-xs text-ivory/60">
            Beauté
          </span>
          <span className="uppercase tracking-widest text-xs text-ivory/60">
            Publicité
          </span>
        </div>
      </div>
    </section>
  );
}
