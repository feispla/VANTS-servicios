import { Link } from "wouter";
import { SectionLink } from "./SectionLink";

export function Footer() {
  return (
    <footer className="border-t border-edge bg-deep text-[13.5px] text-dim">
      <div className="wrap flex flex-wrap items-center justify-between gap-4 py-8">
        <div>
          <strong className="font-display text-white">VANTS GAMES · Servicios</strong>
          <span className="ml-2 text-dim">© 2026 Todos los derechos reservados.</span>
        </div>
        <div className="flex flex-wrap gap-5">
          <a href="https://vants.cc" className="text-link no-underline hover:text-white">vants.cc</a>
          <a href="https://track.vants.cc" className="text-link no-underline hover:text-white">VANTS TRACK</a>
          <Link href="/soporte" className="text-link no-underline hover:text-white">Soporte</Link>
          <SectionLink to="faq" className="text-link no-underline hover:text-white">Preguntas</SectionLink>
          <SectionLink to="contacto" className="text-link no-underline hover:text-white">Contacto</SectionLink>
        </div>
      </div>
    </footer>
  );
}
