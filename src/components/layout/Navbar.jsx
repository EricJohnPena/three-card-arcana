import { useState } from "react";
import { Sparkles, Menu, X } from "lucide-react";
import { APP_NAME } from "../../constants/tarot";

const navigationLinks = [
  { label: "Home", href: "#home" },
  { label: "Reading", href: "#reading" },
  { label: "About", href: "#about" },
  { label: "History", href: "#history" },
];

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function closeMenu() {
    setIsMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-arcane-border/60 bg-midnight/90 backdrop-blur-md">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-7xl flex-wrap items-center justify-between px-4 py-4 sm:px-6 lg:px-8"
      >
        <a
          href="#home"
          onClick={closeMenu}
          className="flex items-center gap-2 text-gold"
        >
          <Sparkles size={22} strokeWidth={1.5} aria-hidden="true" />

          <span className="font-display text-sm font-semibold sm:text-base">
            {APP_NAME}
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navigationLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted transition-colors hover:text-gold"
            >
              {link.label}
            </a>
          ))}
        </div>

        <button
          type="button"
          aria-label={
            isMenuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen((previous) => !previous)}
          className="rounded-md p-2 text-gold md:hidden"
        >
          {isMenuOpen ? (
            <X size={24} aria-hidden="true" />
          ) : (
            <Menu size={24} aria-hidden="true" />
          )}
        </button>

        <div
          id="mobile-navigation"
          className={`
            w-full flex-col gap-4 border-t
            border-arcane-border pt-4 mt-4
            md:hidden
            ${isMenuOpen ? "flex" : "hidden"}
          `}
        >
          {navigationLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className="rounded-md px-2 py-2 text-sm text-muted hover:bg-arcana hover:text-gold"
            >
              {link.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
