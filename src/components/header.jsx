import headerImg from "../assets/lga2.jpg";
import "./header.css";

export default function Header() {
return (
    <header
        className="header"
        style={{ backgroundImage: `url(${headerImg})` }}
    >
    <div className="menu_container"></div>

    <div className="header-content container">
        <div className="header-info">
            <h1>Servicio de inyección</h1>
            <p>MAS DE 10 AÑOS DE EXPERIENCIA</p>

        <a
            href="https://wa.me/qr/QQVIDTIXJJPWP1"
            className="btn-1"
        >
            CONTACTANOS
        </a>
        </div>
    </div>
    </header>
);
}
