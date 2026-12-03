import { useState } from "react";
import { Link } from "wouter";
import { SectionLink } from "../components/SectionLink";
import { Contacto } from "../components/Contacto";
import { Faq } from "../components/Faq";
import {
  canales,
  gruposPlanes,
  pasos,
  servicios,
  temasSoporte,
  ventajasAsistente,
  type Plan,
} from "../data/catalogo";
import { useScrollToHash } from "../lib/useScrollToHash";

const PLAN_DESTACADO = new Set(["Negocio", "Estándar", "Optimización completa"]);

function Hero() {
  return (
    <section id="inicio" className="wrap grid items-center gap-10 py-14 lg:grid-cols-[1.15fr_0.85fr] lg:py-22">
      <div className="flex flex-col gap-6">
        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-chip bg-white/[0.03] px-3.5 py-1.5 text-[12px] font-semibold tracking-[0.08em] text-[#c7d2fe] uppercase">
          <span className="size-2 rounded-full bg-online" />
          Diseño Web · Soporte · Asistente IA 24/7
        </span>
        <h1 className="text-[clamp(34px,5.2vw,54px)] leading-[1.06] font-bold">
          Tu web profesional hecha por <span className="text-soft">VANTS</span>, con asistente siempre activo.
        </h1>
        <p className="max-w-[540px] text-[17px] leading-relaxed text-muted">
          Diseñamos, publicamos y mantenemos tu página web lista para convertir clientes. Además conectamos un asistente con voz y texto sincronizado a tu Discord y WhatsApp las 24 horas.
        </p>
        <div className="flex flex-wrap gap-3">
          <SectionLink to="planes" className="btn px-6 py-3">Ver planes y precios</SectionLink>
          <SectionLink to="asistente" className="btn btn-ghost px-6 py-3">Cómo funciona el asistente</SectionLink>
        </div>
        <div className="mt-2 grid max-w-[520px] grid-cols-3 gap-3 border-t border-edge pt-5">
          <div>
            <b className="font-display text-[22px] text-white">5 a 20d</b>
            <span className="block text-[12.5px] text-dim">Entrega garantizada</span>
          </div>
          <div>
            <b className="font-display text-[22px] text-white">24/7</b>
            <span className="block text-[12.5px] text-dim">Asistente voz y texto</span>
          </div>
          <div>
            <b className="font-display text-[22px] text-white">100%</b>
            <span className="block text-[12.5px] text-dim">Adaptable a móvil</span>
          </div>
        </div>
      </div>

      <div
        aria-label="Ejemplo de conversación con el asistente"
        className="flex flex-col gap-3.5 rounded-2xl border border-line bg-card/90 p-6 shadow-2xl shadow-black/40"
      >
        <div className="flex items-center justify-between border-b border-edge pb-3.5">
          <div className="flex items-center gap-2.5">
            <span className="size-2.5 rounded-full bg-online" />
            <strong className="text-[14px] text-white">Asistente VANTS · En línea</strong>
          </div>
          <span className="rounded-full border border-chip px-2.5 py-0.5 text-[11px] font-semibold text-soft">Voz + Texto</span>
        </div>
        <p className="rounded-2xl rounded-bl-sm bg-bubble px-4 py-3 text-[14.5px] leading-normal text-ink">
          ¡Hola! Soy el asistente de VANTS GAMES. Te muestro precios, tiempos de entrega o paso tu caso a un asesor.
        </p>
        <p className="self-end rounded-2xl rounded-br-sm bg-accent px-4 py-3 text-[14.5px] leading-normal text-white">
          ¿Cuánto cuesta una web completa para mi equipo o negocio?
        </p>
        <p className="rounded-2xl rounded-bl-sm bg-bubble px-4 py-3 text-[14.5px] leading-normal text-ink">
          Desde $150 en pago único (Inicio) o $350 (Negocio completo). Todo queda sincronizado con tu Discord y WhatsApp.
        </p>
        <div className="mt-1 flex flex-wrap gap-2 border-t border-edge pt-3 text-[11.5px] font-semibold text-soft">
          {["Texto", "Voz", "Discord", "WhatsApp"].map((t) => (
            <span key={t} className="rounded-full border border-chip bg-white/[0.02] px-2.5 py-1">{t}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Servicios({ onSelectGrupo }: { onSelectGrupo: (id: string) => void }) {
  return (
    <section id="servicios" className="border-y border-edge bg-band py-16 sm:py-22">
      <div className="wrap">
        <div className="max-w-[660px]">
          <p className="eyebrow">Catálogo de servicios</p>
          <h2 className="heading">Todo lo que ofrece VANTS Servicios</h2>
          <p className="sub">
            Creamos tu presencia digital completa, la optimizamos para cargar en milisegundos y la mantenemos activa todo el año.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {servicios.map((s) => (
            <SectionLink
              key={s.titulo}
              to={s.href.startsWith("planes") ? "planes" : s.href}
              onClick={() => {
                if (s.href.startsWith("planes")) onSelectGrupo(s.href);
              }}
              className="card group hover:border-soft/60 hover:bg-card/80"
            >
              <span className="grid size-11 place-items-center rounded-xl border border-chip bg-bubble font-display text-[15px] font-bold text-[#c7d2fe]">
                {s.num}
              </span>
              <h3 className="text-[19px]">{s.titulo}</h3>
              <p className="text-[14.5px] leading-relaxed text-muted">{s.desc}</p>
              <span className="mt-auto pt-2 text-[14px] font-semibold text-soft transition group-hover:translate-x-0.5">
                Ver detalles →
              </span>
            </SectionLink>
          ))}
        </div>
      </div>
    </section>
  );
}

function TarjetaPlan({ plan }: { plan: Plan }) {
  const destacado = PLAN_DESTACADO.has(plan.nombre);
  return (
    <article
      className={`card relative gap-5 p-7 ${
        destacado ? "border-accent/80 bg-gradient-to-b from-[#171f3d] to-card shadow-xl shadow-accent/10" : ""
      }`}
    >
      {destacado && (
        <span className="absolute top-5 right-5 rounded-full border border-accent/60 bg-accent/20 px-2.5 py-0.5 text-[11px] font-semibold text-[#c7d2fe]">
          Más elegido
        </span>
      )}
      <div>
        <h3 className="text-[21px]">{plan.nombre}</h3>
        <p className="mt-1 text-[14px] text-muted">{plan.desc}</p>
      </div>
      <p className="font-display text-[38px] leading-none font-bold text-white">
        {plan.precio}
        <span className="font-sans text-[14px] font-medium text-dim">{plan.periodo}</span>
      </p>
      <ul className="flex flex-col gap-2.5 border-t border-edge pt-4 text-[14.5px] leading-normal text-link">
        {plan.incluye.map((i) => (
          <li key={i} className="flex items-start gap-2.5">
            <span aria-hidden="true" className="mt-0.5 text-online">✓</span>
            <span>{i}</span>
          </li>
        ))}
      </ul>
      <SectionLink to="contacto" className={`btn mt-auto w-full ${destacado ? "" : "btn-ghost"}`}>
        Elegir {plan.nombre}
      </SectionLink>
    </article>
  );
}

function Planes({ grupoActivo, setGrupoActivo }: { grupoActivo: string; setGrupoActivo: (id: string) => void }) {
  const grupo = gruposPlanes.find((g) => g.id === grupoActivo) ?? gruposPlanes[0];

  return (
    <section id="planes" className="wrap py-16 sm:py-22">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="eyebrow">Precios claros en USD</p>
          <h2 className="heading">Planes y precios</h2>
          <p className="sub">Elige la categoría para comparar cada plan. Dominio y alojamiento siempre a nombre del cliente.</p>
        </div>

        <div role="tablist" aria-label="Categorías de planes" className="flex flex-wrap gap-1.5 rounded-xl border border-edge bg-band p-1.5">
          {gruposPlanes.map((g) => {
            const activo = g.id === grupo.id;
            return (
              <button
                key={g.id}
                type="button"
                role="tab"
                aria-selected={activo}
                onClick={() => setGrupoActivo(g.id)}
                className={`cursor-pointer rounded-lg px-4 py-2 text-[13.5px] font-semibold transition ${
                  activo ? "bg-accent text-white" : "text-muted hover:text-white"
                }`}
              >
                {g.titulo.replace(" de páginas web", " Web").replace(" del servicio", "").replace(" de la web", "")}
              </button>
            );
          })}
        </div>
      </div>

      <div id={grupo.id} className="mt-8">
        <div className="mb-5 flex flex-wrap items-center gap-3">
          <h3 className="text-[22px]">{grupo.titulo}</h3>
          <span className="rounded-full border border-chip bg-white/[0.03] px-3 py-0.5 text-[12px] font-semibold tracking-[0.06em] text-soft uppercase">
            {grupo.tipo}
          </span>
        </div>

        <div className={`grid gap-5 ${grupo.planes.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"}`}>
          {grupo.planes.map((p) => (
            <TarjetaPlan key={p.nombre} plan={p} />
          ))}
        </div>

        {grupo.nota && (
          <p className="mt-5 rounded-xl border border-edge bg-band px-4 py-3 text-[14px] text-link">
            {grupo.nota}
          </p>
        )}
      </div>
    </section>
  );
}

function Proceso() {
  return (
    <section id="proceso" className="border-y border-edge bg-band py-16 sm:py-22">
      <div className="wrap">
        <p className="eyebrow">Flujo de trabajo</p>
        <h2 className="heading">Cómo creamos tu web paso a paso</h2>
        <p className="sub">Del primer mensaje a la publicación final, con avances visibles en cada etapa.</p>
        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {pasos.map((p, i) => (
            <li key={p.titulo} className="card gap-2.5 p-5">
              <span className="font-display text-[13px] font-bold tracking-[0.08em] text-soft uppercase">
                Paso 0{i + 1}
              </span>
              <h3 className="text-[17px]">{p.titulo}</h3>
              <p className="text-[14px] leading-relaxed text-muted">{p.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Asistente() {
  return (
    <section id="asistente" className="wrap grid items-center gap-10 py-16 lg:grid-cols-2 lg:py-22">
      <div>
        <p className="eyebrow">Asistente IA · Voz y Texto 24/7</p>
        <h2 className="heading">Atiende a tus clientes incluso cuando duermes</h2>
        <p className="sub">
          Contesta dudas de servicios, precios, estado de pedidos y soporte automáticamente, y sincroniza cada conversación con tu Discord y WhatsApp.
        </p>
        <ul className="mt-6 flex flex-col gap-3 text-[15px] text-link">
          {ventajasAsistente.map((v) => (
            <li key={v} className="flex items-start gap-2.5">
              <span aria-hidden="true" className="mt-0.5 text-online">✓</span>
              <span>{v}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {canales.map((c) => (
          <div key={c.titulo} className="card gap-2 p-6">
            <h3 className="text-[17px]">{c.titulo}</h3>
            <p className="text-[14px] leading-relaxed text-muted">{c.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function SoporteResumen() {
  return (
    <section id="soporte" className="border-y border-edge bg-band py-16 sm:py-22">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Soporte continuo</p>
            <h2 className="heading">Después de la entrega, seguimos contigo</h2>
          </div>
          <Link href="/soporte" className="btn btn-ghost">Abrir centro de soporte →</Link>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {temasSoporte.map((t) => (
            <div key={t.titulo} className="card gap-1.5 p-5">
              <h3 className="font-sans text-[16px] font-semibold">{t.titulo}</h3>
              <p className="text-[14px] leading-relaxed text-muted">{t.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PreguntasResumen() {
  return (
    <section id="faq" className="wrap py-16 sm:py-20">
      <p className="eyebrow">Dudas frecuentes</p>
      <h2 className="heading">Preguntas y respuestas</h2>
      <p className="sub">Plazos de entrega, métodos de pago en Venezuela/USD, cambios y soporte.</p>
      <div className="mt-6">
        <Faq />
      </div>
    </section>
  );
}

export function Home() {
  const [grupoActivo, setGrupoActivo] = useState(gruposPlanes[0].id);
  useScrollToHash();

  return (
    <>
      <Hero />
      <Servicios onSelectGrupo={setGrupoActivo} />
      <Planes grupoActivo={grupoActivo} setGrupoActivo={setGrupoActivo} />
      <Proceso />
      <Asistente />
      <SoporteResumen />
      <PreguntasResumen />
      <Contacto />
    </>
  );
}
