import "./contact.css";

import { useState } from "react";

export default function Contact() {
const [nombre, setNombre] = useState("");
const [email, setEmail] = useState("");
const [mensaje, setMensaje] = useState("");

const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ nombre, email, mensaje });
};

const handleReset = () => {
    setNombre("");
    setEmail("");
    setMensaje("");
};

return (
    <section className="contacto">
        <h2>Contacto</h2>

    <form onSubmit={handleSubmit}>
        <label>Nombre</label>
        <input
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
        />

        <label>Email</label>
        <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
        />

        <label>Mensaje</label>
        <textarea
            value={mensaje}
            onChange={(e) => setMensaje(e.target.value)}
        />

        <div>
            <button type="submit" className="enviar">Enviar</button>
            <button type="button" onClick={handleReset} className="borrar">Borrar</button>
        </div>
    </form>
    </section>
);
}
