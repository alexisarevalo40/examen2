
import Card from "./Card";

export default function Servicios({ cards }) {
return (
    <section id="about">
    <div className="servicio">
        <div className="cards">
            <h2>Servicios</h2>
        </div>

        <div className="products">
            {cards.map((c, i) => (
            <Card
                key={i}
                imagen={c.img}
                titulo={c.titulo}
                texto={c.texto}
            />
        ))}
        </div>

        </div>
    </section>
);
}
