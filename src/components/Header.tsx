import { Link } from "wouter";
import { DiscordLoginButton } from "./DiscordLoginButton";
import { SectionLink } from "./SectionLink";

const enlace = "text-link no-underline hover:text-white";

export function Header() {
  return (
    <header className="border-b border-edge">
      <nav aria-label="Principal" className="wrap flex flex-wrap items-center justify-between gap-4 py-4">
        <Link href="/" className="flex items-center gap-2.5 font-display text-xl font-bold text-white no-underline">
          <span aria-hidden="true" className="grid size-9 place-items-center rounded-[10px] bg-accent">V</span>
          <span>
            VANTS GAMES <span className="font-medium text-dim">· Servicios</span>
          </span>
        </Link>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[15px] font-medium">
          <SectionLink to="servicios" className={enlace}>Servicios</SectionLink>
          <SectionLink to="planes" className={enlace}>Precios</SectionLink>
          <SectionLink to="proceso" className={enlace}>Cómo se crea</SectionLink>
          <SectionLink to="asistente" className={enlace}>Asistente 24/7</SectionLink>
          <Link href="/soporte" className={(active) => `${enlace} ${active ? "text-white" : ""}`}>Soporte</Link>
          <DiscordLoginButton />
          <SectionLink to="contacto" className="btn px-5 py-3">Pedir mi web</SectionLink>
        </div>
      </nav>
    </header>
  );
}
