import { Sparkles, GitFork } from "lucide-react";
import { APP_NAME } from "../../constants/tarot";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-arcane-border/60 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          <div className="text-center md:text-left">
            <a
              href="#home"
              className="inline-flex items-center gap-2 text-gold"
            >
              <Sparkles size={20} aria-hidden="true" />

              <span className="font-display font-semibold">{APP_NAME}</span>
            </a>

            <p className="mt-3 text-xs text-muted">
              Discover the wisdom within.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex items-center gap-6"
          >
            <a href="#home" className="text-sm text-muted hover:text-gold">
              Home
            </a>

            <a href="#reading" className="text-sm text-muted hover:text-gold">
              Reading
            </a>

            <a href="#about" className="text-sm text-muted hover:text-gold">
              About
            </a>

            <a
              href="https://github.com/EricJohnPena/three-card-arcana"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View GitHub repository (opens in a new tab)"
              className="text-muted hover:text-gold"
            >
              <GitFork size={20} aria-hidden="true" />
            </a>
          </nav>
        </div>

        <div className="mt-8 border-t border-arcane-border pt-8 text-center">
          <p className="mx-auto max-w-2xl text-xs leading-relaxed text-muted">
            Tarot readings are intended for entertainment and personal
            reflection. They do not predict future events or replace
            professional advice.
          </p>

          <p className="mt-4 text-xs text-muted">
            © {currentYear} {APP_NAME}.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
