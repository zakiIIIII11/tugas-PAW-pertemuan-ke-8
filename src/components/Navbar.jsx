import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useStore } from "../context/StoreContext";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { wishlist, theme, toggleTheme } = useStore();

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand" onClick={closeMenu}>
          <span className="brand-icon">N</span>
          <span>NusaStore</span>
        </Link>

        <nav className={`nav-links ${isMenuOpen ? "open" : ""}`}>
          <NavLink
            to="/"
            end
            onClick={closeMenu}
            className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
          >
            Beranda
          </NavLink>
          <NavLink
            to="/produk"
            onClick={closeMenu}
            className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
          >
            Katalog
          </NavLink>
          <NavLink
            to="/tambah"
            onClick={closeMenu}
            className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
          >
            + Tambah Produk
          </NavLink>
          <NavLink
            to="/favorit"
            onClick={closeMenu}
            className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
          >
            Favorit
            <span className="badge-count">{wishlist.length}</span>
          </NavLink>
        </nav>

        <div className="nav-right">
          <button
            type="button"
            className="icon-btn"
            onClick={toggleTheme}
            title={
              theme === "light" ? "Aktifkan Mode Gelap" : "Aktifkan Mode Terang"
            }
            aria-label="Ganti Tema"
          >
            {theme === "light" ? "🌙" : "☀️"}
          </button>

          <button
            type="button"
            className="menu-toggle"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label="Toggle Menu Navigasi"
          >
            {isMenuOpen ? "✕" : "☰ Menu"}
          </button>
        </div>
      </div>
    </header>
  );
}
