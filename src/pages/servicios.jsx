
import "./servicios2.css"; // si tenés css propio

export default function Servicios() {
return (
    <div className="body">

    <header className="header">
        <div className="menu container">
            <Link to="/" className="logo">MECANICA LGA</Link>

        <input type="checkbox" id="menu" />
            <label htmlFor="menu">
                <img src={menuIcon} className="menu-icono" alt="menu" />
            </label>

        <nav className="navbar">
            <ul>
                <li><Link to="/">Inicio</Link></li>
                <li><Link to="/servicios">Servicios</Link></li>
                <li>
                <a
                    href="https://wa.me/qr/QQVIDTIXJJPWP1"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Contacto
                </a>
                </li>
                <li><Link to="/ubicacion">Ubicación</Link></li>
            </ul>
        </nav>
        </div>
    </header>

      {/* CONTENIDO DE SERVICIOS */}
    <section className="servicios">
        <h1>Nuestros Servicios</h1>

        <div className="servicios-grid">
            <article className="servicio-card">
            <h2>Inyección Electrónica</h2>
            <p>Diagnóstico y reparación con más de 10 años de experiencia.</p>
            </article>

            <article className="servicio-card">
            <h2>Mecánica General</h2>
            <p>Mantenimiento integral y reparaciones.</p>
            </article>

            <article className="servicio-card">
            <h2>Embragues</h2>
            <p>Cambio y reparación de embragues.</p>
            </article>
        </div>
    </section>
    </div>
);
}
