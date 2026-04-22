import './Header.css';

function Header() {
  return (
    <header className="header">
      <div className="header__scanline" />
      <p className="header__subtitle">— ACADEMIC TERMINAL v2.0</p>
      <h1 className="header__title">
        <span className="header__title-white">STUDENT </span>
        <span className="header__title-neon">SCOREBOARD</span>
      </h1>
      <div className="header__divider" />
    </header>
  );
}

export default Header;
