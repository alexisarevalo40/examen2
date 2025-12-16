export default function Ubicacion() {
  return (
    <section className="mecanica-2">
      <div id="mapa">
        <h1>Córdoba Capital</h1>

        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14285.786589850002!2d-64.27742800669363!3d-31.315236481943064!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94329dac7f682949%3A0x49d83bdbab1004f3!2sPort%C3%B3n%20De%20Piedra!5e0!3m2!1sen!2sar!4v1759452495523!5m2!1sen!2sar"
          width="600"
          height="450"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Mapa Córdoba"
        />
      </div>
    </section>
  );
}
