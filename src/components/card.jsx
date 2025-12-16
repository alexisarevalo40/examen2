import "./card.css";
import PropTypes from "prop-types";

export default function Card({ imagen, titulo, texto }) {
return (
    <div className="product">

    <div className="image">
        <img src={imagen} alt={titulo} />
    </div>

    <div className="nameprice">
        <h3>{titulo}</h3>
    </div>

    <p>{texto}</p>

    <div className="buy">
        <a >
            <button>Nuestros servicios</button>
        </a>
    </div>
    </div>
);
}

Card.propTypes = {
imagen: PropTypes.string.isRequired,
titulo: PropTypes.string.isRequired,
texto: PropTypes.string.isRequired,
};
