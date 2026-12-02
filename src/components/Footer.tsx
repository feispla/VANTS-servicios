import { Link } from "wouter";
import { SectionLink } from "./SectionLink";

export function Footer() {
  return (
    <footer className="border-t border-edge bg-deep text-sm text-dim">
      <div className="wrap flex flex-wrap justify-between gap-4 py-8">
        <span>© 2026 VANTS GAMES. Todos los derechos reservados.</span>
        <span className="flex flex-wrap gap-6">
          <Link href="/soporte" className="text-link no-underline hover:text-white">Soporte</Link>
          <Link href="/soporte#faq" className="text-link no-underline hover:text-white">Preguntas</Link>
          <SectionLink to="contacto" className="text-link no-underline hover:text-white">Contacto</SectionLink>
        </span>
      </div>
    </footer>
  );
}
