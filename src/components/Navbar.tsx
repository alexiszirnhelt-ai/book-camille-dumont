import { PAGES, type PageId } from "../page";

type NavbarProps = {
  current: PageId;
  onNavigate: (id: PageId) => void;
};

export default function Navbar({ current, onNavigate }: NavbarProps) {
  return (
    <nav className="fixed top-0 inset-x-0 z-10 flex items-center justify-center gap-8 py-6 font-serif">
      {PAGES.map((page) => (
        <button
          key={page.id}
          type="button"
          onClick={() => onNavigate(page.id)}
          aria-current={current === page.id ? "page" : undefined}
          className={
            "text-sm uppercase tracking-widest transition-colors " +
            (current === page.id
              ? "text-gold"
              : "text-ivory hover:text-gold")
          }
        >
          {page.label}
        </button>
      ))}
    </nav>
  );
}
