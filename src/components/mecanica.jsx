import "./mecanica.css";
import PropTypes from "prop-types";

export default function Mecanica({ titulo, texto, img1, img2, boton }) {
return (
    <section className="mecanica container">
        
    <div id="#about" className="mecanica-1">
        <h2 dangerouslySetInnerHTML={{ __html: titulo }}></h2>
        <p>{texto}</p>

        {boton && (
        <a href="https://wa.me/qr/QQVIDTIXJJPWP1" className="btn-2">
            Contactanos
        </a>
        )}
    </div>

    <div className="mecanica-2">
        <img className="img-1" src={img1} alt="LGA" />
        <img className="img-2" src={img2} alt="LGA" />
    </div>
    </section>
);

}

Mecanica.propTypes = {
titulo: PropTypes.string.isRequired,
texto: PropTypes.string.isRequired,
img1: PropTypes.string.isRequired,
img2: PropTypes.string.isRequired,
boton: PropTypes.bool
};
