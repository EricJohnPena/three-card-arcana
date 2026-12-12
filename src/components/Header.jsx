import { APP_NAME } from "../constants/tarot";

function Header() {
  return (
    <header className="mx-auto mb-12 max-w-3xl text-center">
      <p className="mb-4 text-xs font-medium uppercase tracking-[0.3em] text-gold">
        The wisdom within
      </p>

      <h1 className="font-display text-3xl font-bold tracking-wide text-gold sm:text-4xl lg:text-5xl">
        {APP_NAME}
      </h1>

      <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
        Discover the wisdom of your past, present, and future through tarot.
      </p>
    </header>
  );
}

export default Header;
