import { useState } from "react";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "#lucrari", label: "Lucrări" },
  { href: "#demonstratii", label: "Grafuri" },
  { href: "#lanturi", label: "Lanțuri binare" },
  { href: "#atlas", label: "Proiecte" },
  { href: "#laborator", label: "Laborator" },
  { href: "#biblioteca", label: "Bibliotecă" },
] as const;

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleJumpToStudio = () => {
    setMobileOpen(false);
    const el = document.getElementById("studio-video");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#ddd6ca] bg-[#fbf9f5]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6">
        <a
          href="#introducere"
          className="font-serif text-2xl font-semibold tracking-tight text-[#1c1917] whitespace-nowrap shrink-0"
        >
          Calin Zagor
        </a>

        <nav
          aria-label="Navigație principală"
          className="hidden xl:flex items-center gap-7 text-sm font-medium text-[#524d47]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#1c1917] hover:underline underline-offset-4"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleJumpToStudio}
            className="hidden sm:inline-flex items-center justify-center rounded-sm bg-[#1e3a8a] px-4 py-2 text-xs font-medium tracking-wide text-[#fbf9f5] transition-colors hover:bg-[#172e6e] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Generează video
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Închide meniul" : "Deschide meniul"}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm text-[#1c1917] hover:bg-[#f2ede4] xl:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#ddd6ca] bg-[#fbf9f5] px-6 py-4 xl:hidden">
          <nav aria-label="Navigație mobilă" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-2.5 text-sm font-medium text-[#1c1917] border-b border-[#ebe5da] last:border-b-0"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={handleJumpToStudio}
              className="mt-3 w-full rounded-sm bg-[#1e3a8a] px-4 py-2.5 text-sm font-medium text-[#fbf9f5] cursor-pointer"
            >
              Generează video
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
