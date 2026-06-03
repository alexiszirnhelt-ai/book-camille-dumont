import SectionLabel from "../components/SectionLabel";

const img = (id: string) =>
  `https://images.unsplash.com/${id}?q=80&w=900&auto=format&fit=crop`;

const SECTIONS = [
  {
    title: "Vogue Paris",
    photos: [
      "photo-1528936466093-76ffdfcf7a40",
      "photo-1528936308365-17edd51d4f17",
      "photo-1528936152936-b5e5541a8d6b",
      "photo-1528935344480-497c6c6536d6",
    ],
  },
  {
    title: "L'Oréal Paris",
    photos: [
      "photo-1528933691470-47ab3c30babb",
      "photo-1528933874788-ec67ed490c3e",
      "photo-1528930847795-548abbd36358",
      "photo-1528931082199-bcd2cdd1757f",
    ],
  },
  {
    title: "Maison Margiela",
    photos: [
      "photo-1512239207788-26c81e10ceb5",
      "photo-1512239403333-b0a61b8fbb27",
      "photo-1512241751473-17f23274390f",
      "photo-1512241818153-6b9565335e54",
      "photo-1512242362445-4395ead6a372",
      "photo-1512241876245-1baa248c290c",
    ],
  },
  {
    title: "Sandro",
    photos: [
      "photo-1524504542391-127872011665",
      "photo-1524504388940-b1c1722653e1",
    ],
  },
  {
    title: "Studio Lumière",
    photos: [
      "photo-1524504259109-ddd837233694",
      "photo-1524503666476-304462481f0f",
    ],
  },
];

export default function Portfolio() {
  return (
    <section className="min-h-screen px-6 pt-24 lg:px-16 lg:pt-32 pb-16">
      <SectionLabel>Portfolio</SectionLabel>
      <h1 className="font-serif text-4xl lg:text-6xl mt-6 mb-16">
        Sélection <span className="italic">2024–2026</span>
      </h1>

      <div className="space-y-16 lg:space-y-24">
        {SECTIONS.map((section, i) => (
          <div key={section.title}>
            {/* titre de la section */}
            <h2 className="flex items-baseline gap-4 font-serif text-2xl lg:text-3xl border-b border-ivory/10 pb-4">
              <span className="text-gold text-sm tracking-widest">
                {String(i + 1).padStart(2, "0")}
              </span>
              {section.title}
            </h2>

            {/* grille de photos de CETTE section */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mt-6">
              {section.photos.map((id) => (
                <img
                  key={id}
                  src={img(id)}
                  alt={section.title}
                  className="aspect-3/4 w-full object-cover"
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}