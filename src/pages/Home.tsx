import { Link } from "wouter";
import { SectionLink } from "../components/SectionLink";
import { Contacto } from "../components/Contacto";
import { canales, gruposPlanes, pasos, servicios, temasSoporte, ventajasAsistente, type Plan } from "../data/catalogo";
import { useScrollToHash } from "../lib/useScrollToHash";

function Hero() {
  return (
    <section id="inicio" className="wrap flex flex-wrap items-center gap-14 py-16 sm:py-24">
      <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-6">
        <span className="self-start rounded-full border border-chip px-3.5 py-2 text-[13px] font-semibold tracking-[0.08em] text-[#c7d2fe] uppercase">
          Creación web · Soporte · Asistente 24/7
        </span>
        <h1 className="text-[clamp(36px,6vw,58px)] leading-[1.05] font-bold">
          Tu web, hecha por VANTS. Tu asistente, siempre activo.
        </h1>
        <p className="max-w-[560px] text-[19px] leading-relaxed text-muted">
          Diseñamos y entregamos tu página web y le sumamos un asistente con voz que responde a tus clientes las 24 horas.
          Todo lo que pregunten queda sincronizado en Discord y WhatsApp para que nunca pierdas un mensaje.
        </p>
        <div className="flex flex-wrap gap-3.5">
          <SectionLink to="planes" className="btn">Ver precios</SectionLink>
          <SectionLink to="asistente" className="btn btn-light">Probar el asistente</SectionLink>
        </div>
      </div>

      <div aria-label="Ejemplo de conversación con el asistente" className="flex min-w-0 flex-[1_1_380px] flex-col gap-4 rounded-[20px] border border-line bg-card p-7">
        <div className="flex items-center gap-2.5">
          <span className="size-2.5 rounded-full bg-online" />
          <strong className="text-white">Asistente VANTS · en línea</strong>
        </div>
        <p className="rounded-[14px] rounded-bl-[4px] bg-bubble px-4 py-3.5 text-[15px] leading-normal">
          ¡Hola! Soy el asistente de VANTS GAMES. Te cuento precios, estilos de web o cómo funciona el soporte.
        </p>
        <p className="self-end rounded-[14px] rounded-br-[4px] bg-accent px-4 py-3.5 text-[15px] leading-normal text-white">
          ¿Cuánto cuesta una web para mi equipo?
        </p>
        <p className="rounded-[14px] rounded-bl-[4px] bg-bubble px-4 py-3.5 text-[15px] leading-normal">
          Tenemos varios planes. Te los muestro y, si quieres, un asesor continúa por Discord o WhatsApp.
        </p>
        <div className="flex flex-wrap gap-2 text-xs font-semibold text-soft">
          {["Texto", "Voz", "Discord", "WhatsApp"].map((t) => (
            <span key={t} className="rounded-full border border-chip px-2.5 py-1.5">{t}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Servicios() {
  return (
    <section id="servicios" className="border-y border-edge bg-band py-16 sm:py-24">
      <div className="wrap">
        <p className="eyebrow">Todos los servicios</p>
        <h2 className="heading">Lo que ofrece VANTS GAMES</h2>
        <p className="sub">
          Para quien quiera una página web para su negocio o colaborar con nosotros: la creamos, la cuidamos y la hacemos rápida.
        </p>
        <div className="mt-10 grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-5">
          {servicios.map((s) => (
            <SectionLink key={s.titulo} to={s.href} className="card transition-colors hover:border-soft">
              <span className="grid size-12 place-items-center rounded-xl bg-bubble font-display text-lg font-bold text-[#c7d2fe]">{s.num}</span>
              <h3 className="text-[21px]">{s.titulo}</h3>
              <p className="text-[15px] leading-relaxed">{s.desc}</p>
              <span className="mt-auto text-[15px] font-semibold text-soft">Ver más →</span>
            </SectionLink>
          ))}
        </div>
      </div>
    </section>
  );
}

function TarjetaPlan({ plan }: { plan: Plan }) {
  return (
    <article className="card gap-[18px] p-8">
      <h3 className="text-[22px]">{plan.nombre}</h3>
      <p className="font-display text-[40px] leading-none font-bold text-white">
        {plan.precio}
        <span className="font-sans text-base font-medium text-muted">{plan.periodo}</span>
      </p>
      <p className="text-[15px] leading-relaxed">{plan.desc}</p>
      <ul className="flex list-disc flex-col gap-2 pl-5 text-[15px] leading-normal text-link">
        {plan.incluye.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
      <SectionLink to="contacto" className="btn mt-auto">Elegir este plan</SectionLink>
    </article>
  );
}

function Planes() {
  return (
    <section id="planes" className="wrap py-16 sm:py-24">
      <p className="eyebrow">Precios</p>
      <h2 className="heading">Planes y precios</h2>
      <p className="sub">Precios en dólares (USD). El dominio y el alojamiento se pagan aparte, a nombre del cliente.</p>
      {gruposPlanes.map((g) => (
        <div key={g.id}>
          <h3 id={g.id} className="mt-14 flex flex-wrap items-baseline gap-3 text-2xl">
            {g.titulo}
            <span className="font-sans text-[13px] font-semibold tracking-[0.06em] text-soft uppercase">{g.tipo}</span>
          </h3>
          <div className="mt-6 grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-5">
            {g.planes.map((p) => (
              <TarjetaPlan key={p.nombre} plan={p} />
            ))}
          </div>
          {g.nota && <p className="mt-5 text-[15px] text-muted">{g.nota}</p>}
        </div>
      ))}
    </section>
  );
}

function Proceso() {
  return (
    <section id="proceso" className="border-y border-edge bg-band py-16 sm:py-24">
      <div className="wrap">
        <h2 className="heading">Cómo se crea tu web</h2>
        <p className="sub">Del primer mensaje a la entrega, siempre sabes en qué paso vas.</p>
        <ol className="mt-10 grid grid-cols-[repeat(auto-fit,minmax(min(220px,100%),1fr))] gap-6">
          {pasos.map((p, i) => (
            <li key={p.titulo} className="flex flex-col gap-2.5 border-t-[3px] border-accent pt-5">
              <span className="font-display text-[15px] font-semibold text-soft">Paso {i + 1}</span>
              <h3 className="text-xl">{p.titulo}</h3>
              <p className="text-[15px] leading-relaxed text-muted">{p.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Asistente() {
  return (
    <section id="asistente" className="wrap flex flex-wrap items-center gap-12 py-16 sm:py-24">
      <div className="flex min-w-0 flex-[1_1_480px] flex-col">
        <p className="eyebrow">Asistente con voz · 24/7</p>
        <h2 className="heading">Responde a tus clientes aunque estés durmiendo</h2>
        <p className="sub">
          El asistente contesta por texto y por voz todo lo que tus clientes quieran saber: servicios, precios, estado de su pedido y soporte.
          Cada conversación queda sincronizada para que tú y tu equipo la vean y la continúen cuando quieran.
        </p>
        <ul className="mt-[18px] flex list-disc flex-col gap-2.5 pl-5 text-base text-link">
          {ventajasAsistente.map((v) => (
            <li key={v}>{v}</li>
          ))}
        </ul>
      </div>
      <div className="grid min-w-0 flex-[1_1_360px] grid-cols-1 gap-4 sm:grid-cols-2">
        {canales.map((c) => (
          <div key={c.titulo} className="card gap-2 p-6">
            <h3 className="text-lg">{c.titulo}</h3>
            <p className="text-sm leading-normal">{c.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function SoporteResumen() {
  return (
    <section id="soporte" className="border-y border-edge bg-band py-16 sm:py-24">
      <div className="wrap">
        <p className="eyebrow">Soporte del servicio</p>
        <h2 className="heading">Después de la entrega, seguimos contigo</h2>
        <div className="mt-10 grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-4">
          {temasSoporte.map((t) => (
            <div key={t.titulo} className="card gap-1.5 rounded-[14px] px-6 py-[22px]">
              <h3 className="font-sans text-[17px] font-semibold">{t.titulo}</h3>
              <p className="text-sm leading-normal">{t.desc}</p>
            </div>
          ))}
        </div>
        <Link href="/soporte" className="btn mt-8">Ir al centro de soporte</Link>
      </div>
    </section>
  );
}

export function Home() {
  useScrollToHash();
  return (
    <>
      <Hero />
      <Servicios />
      <Planes />
      <Proceso />
      <Asistente />
      <SoporteResumen />
      <Contacto />
    </>
  );
}
