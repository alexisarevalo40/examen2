import Header from "../components/header";
import Mecanica from "../components/mecanica";
import Servicios from "../components/servicios";
import Contact from "../components/contact";

// imágenes
import motor from "../assets/MOTOR.jpg";
import lga from "../assets/lga.jpg";
import embrague from "../assets/EMBRAGUES.webp";
import embrague2 from "../assets/EMBRAGUES2.jpg";
import mec1 from "../assets/mecanica.jpg";
import osc from "../assets/oscuro.webp";
import card1 from "../assets/crads1.jpg";
import card2 from "../assets/cards2.jpg";
import card3 from "../assets/cards3.jpg";

export default function Home() {
  return (
    <>
      <Header />

      <Mecanica
        titulo="<span>SOMOS LGA</span> MECANICA"
        texto="Una reconocida empresa dedicada..."
        img1={motor}
        img2={lga}
        boton={true}
      />

      <Mecanica
        titulo="<span>CALIDAD</span> CONFIANZA"
        texto="En nuestro taller ofrecemos un servicio eficaz..."
        img1={embrague}
        img2={embrague2}
        boton={false}
      />

      <Mecanica
        titulo="<span>QUÉ</span> HACEMOS"
        texto="En LGA MECANICA contamos con la mejor cobertura..."
        img1={mec1}
        img2={osc}
        boton={true}
      />

      <Servicios
        cards={[
          { img: card1, titulo: "Refrigeraciones", texto: "Lorem ipsum..." },
          { img: card2, titulo: "Frenos", texto: "Lorem ipsum..." },
          { img: card3, titulo: "Distribución", texto: "Lorem ipsum..." },
        ]}
      />

      <Contact />
    </>
  );
}
