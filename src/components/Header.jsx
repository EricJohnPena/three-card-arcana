import { APP_NAME } from "../constants/tarot";

function Header() {
  return (
    <header>
      <h1>{APP_NAME}</h1>

      <p>
        Discover the wisdom of your past, present, and future through tarot.
      </p>
    </header>
  );
}

export default Header;
