import { PAGES, type PageId } from "../page";

type NavbarProps = {
  current: PageId;
  onNavigate: (id: PageId) => void;
};

export default function Navbar({ current, onNavigate }: NavbarProps) {
  const index = PAGES.findIndex((page) => page.id === current);

  return (
    <nav className="fixed top-0 inset-x-0 z-10 flex items-center justify-center md:justify-between px-6 lg:px-16 py-6">
      {/* marque — masquée sur mobile */}
      <span className="hidden md:block text-xs uppercase tracking-[0.25em] text-ivory/70">
        Book de mannequin
      </span>

      {/* liens de navigation */}
      <div className="flex items-center gap-4 md:gap-8">
        {PAGES.map((page) => (
          <button
            key={page.id}
            type="button"
            onClick={() => onNavigate(page.id)}
            aria-current={current === page.id ? "page" : undefined}
            className={
              "text-sm uppercase tracking-widest transition-colors " +
              (current === page.id ? "text-gold" : "text-ivory hover:text-gold")
            }
          >
            {page.label}
          </button>
        ))}
      </div>

      {/* compteur de pages — masqué sur mobile */}
      <span className="hidden md:block text-xs tabular-nums tracking-widest text-ivory/50">
        {String(index + 1).padStart(2, "0")} / {String(PAGES.length).padStart(2, "0")}
      </span>
    </nav>
  );
}
