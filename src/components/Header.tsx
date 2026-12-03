import { useState } from "react";
import { Link, useLocation } from "wouter";
import { DiscordLoginButton } from "./DiscordLoginButton";
import { SectionLink } from "./SectionLink";

const ECOSISTEMA = [
  { label: "vants.cc", href: "https://vants.cc" },
  { label: "VANTS TRACK", href: "https://track.vants.cc" },
  { label: "VANTS Clipper", href: "https://clips.vants.cc" },
  { label: "Servicios", href: "https://servicios.vants.cc", active: true },
];

const enlace = "rounded-lg px-3 py-1.5 text-[14px] font-medium text-link no-underline transition hover:bg-white/[0.06] hover:text-white";

export function Header() {
  const [ruta] = useLocation();
  const [menuAbierto, setMenuAbierto] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-edge bg-bg/85 backdrop-blur-md">
      <div className="hidden border-b border-edge/80 bg-deep/80 sm:block">
        <div className="wrap flex h-8 items-center gap-5 text-[12px] text-dim">
          <span className="font-semibold tracking-[0.1em] text-muted uppercase">Ecosistema VANTS</span>
          {ECOSISTEMA.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={`no-underline transition ${item.active ? "font-semibold text-white" : "text-dim hover:text-white"}`}
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>

      <nav aria-label="Principal" className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex shrink-0 items-center gap-2.5 font-display text-[19px] font-bold text-white no-underline">
          <span aria-hidden="true" className="grid size-8 place-items-center rounded-[9px] bg-accent text-[15px]">V</span>
          <span>
            VANTS <span className="font-medium text-soft">Servicios</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 rounded-xl border border-edge bg-white/[0.02] p-1 lg:flex">
          <SectionLink to="servicios" className={enlace}>Servicios</SectionLink>
          <SectionLink to="planes" className={enlace}>Precios</SectionLink>
          <SectionLink to="proceso" className={enlace}>Cómo se crea</SectionLink>
          <SectionLink to="asistente" className={enlace}>Asistente 24/7</SectionLink>
          <Link
            href="/soporte"
            className={`${enlace} ${ruta === "/soporte" ? "bg-white/[0.08] text-white" : ""}`}
          >
            Soporte
          </Link>
        </div>

        <div className="hidden items-center gap-2.5 lg:flex">
          <DiscordLoginButton />
          <SectionLink to="contacto" className="btn h-9 min-h-0 px-4 text-[13.5px]">Pedir mi web</SectionLink>
        </div>

        <button
          type="button"
          onClick={() => setMenuAbierto((v) => !v)}
          aria-label={menuAbierto ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuAbierto}
          className="grid size-9 cursor-pointer place-items-center rounded-lg border border-line text-link lg:hidden"
        >
          {menuAbierto ? "✕" : "☰"}
        </button>
      </nav>

      {menuAbierto && (
        <div className="border-t border-edge bg-band lg:hidden">
          <div className="wrap flex flex-col gap-2 py-4">
            <div className="grid gap-1" onClick={() => setMenuAbierto(false)}>
              <SectionLink to="servicios" className={enlace}>Servicios</SectionLink>
              <SectionLink to="planes" className={enlace}>Precios</SectionLink>
              <SectionLink to="proceso" className={enlace}>Cómo se crea</SectionLink>
              <SectionLink to="asistente" className={enlace}>Asistente 24/7</SectionLink>
              <Link href="/soporte" className={enlace}>Soporte</Link>
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-2.5 border-t border-edge pt-3">
              <DiscordLoginButton />
              <SectionLink to="contacto" className="btn h-9 min-h-0 flex-1 px-4 text-[13.5px]">Pedir mi web</SectionLink>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
