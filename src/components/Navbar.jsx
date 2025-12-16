import "./navbar.css";
import menuIcon from "../assets/menu.png";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="menu">
      <Link to="/" className="logo">
        MECANICA LGA
      </Link>

      {/* checkbox */}
      <input type="checkbox" id="menu" />

      {/* icono hamburguesa */}
      <label htmlFor="menu">
        <img src={menuIcon} className="menu-icon" alt="menu" />
      </label>

      {/* navegación */}
      <nav className="navbar">
        <ul>
          <li><Link to="/">Inicio</Link></li>
          <li><Link to="/servicios">Servicios</Link></li>
          <li><Link to="/ubicacion">Ubicación</Link></li>
          <li>
            <a
              href="https://wa.me/qr/QQVIDTIXJJPWP1"
              target="_blank"
              rel="noopener noreferrer"
            >
              Contacto
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}


