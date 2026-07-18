import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link className="brand brand--footer" href="/" aria-label="Áurea Eventos, inicio">
            <span className="brand-main">ÁUREA</span>
            <span className="brand-sub">EVENTOS</span>
          </Link>
          <p>Encuentros que encuentran su lugar.</p>
        </div>

        <div className="footer-column">
          <p className="footer-label">Explorar</p>
          <Link href="/nosotros">Nosotros</Link>
          <Link href="/salones">Salones</Link>
          <Link href="/eventos-sociales">Eventos sociales</Link>
          <Link href="/eventos-corporativos">Eventos corporativos</Link>
          <Link href="/preguntas-frecuentes">Preguntas frecuentes</Link>
          <Link href="/contacto">Contacto</Link>
        </div>

        <div className="footer-column">
          <p className="footer-label">Contacto</p>
          <a href="https://wa.me/5491155552800" target="_blank" rel="noreferrer">WhatsApp · +54 9 11 5555 2800</a>
          <a href="tel:+541155552800">Teléfono · (011) 5555 2800</a>
          <a href="mailto:hola@aureaeventos.com.ar">hola@aureaeventos.com.ar</a>
          <a href="https://instagram.com/aurea.eventos" target="_blank" rel="noreferrer">Instagram · @aurea.eventos</a>
        </div>

        <div className="footer-column">
          <p className="footer-label">Cómo llegar</p>
          <p>Corredor de Canning<br />Buenos Aires, Argentina</p>
          <a href="https://maps.google.com/?q=Canning+Buenos+Aires" target="_blank" rel="noreferrer">Ver ubicación en el mapa ↗</a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Áurea Eventos</p>
        <p>Atención con visita coordinada</p>
      </div>
    </footer>
  );
}
