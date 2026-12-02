import { useAsistente } from "../components/AsistenteContext";
import { Contacto } from "../components/Contacto";
import { Faq } from "../components/Faq";
import { SectionLink } from "../components/SectionLink";
import { temasSoporte } from "../data/catalogo";
import { useScrollToHash } from "../lib/useScrollToHash";

export function Soporte() {
  useScrollToHash();
  const { abrir } = useAsistente();
  return (
    <>
      <section className="wrap py-16 sm:py-24">
        <p className="eyebrow">Centro de soporte</p>
        <h1 className="text-[clamp(34px,5vw,52px)] leading-[1.05] font-bold">¿En qué te ayudamos?</h1>
        <p className="sub">
          Si ya tienes tu web con VANTS, aquí encuentras cómo pedir cambios, reportar fallas o resolver dudas de pagos.
          El asistente responde al instante, a cualquier hora.
        </p>
        <div className="mt-8 flex flex-wrap gap-3.5">
          <button type="button" onClick={abrir} className="btn cursor-pointer">Hablar con el asistente</button>
          <SectionLink to="planes-soporte" className="btn btn-light">Ver planes de soporte</SectionLink>
        </div>
      </section>

      <section aria-labelledby="temas" className="border-y border-edge bg-band py-16 sm:py-24">
        <div className="wrap">
          <h2 id="temas" className="heading">Temas de soporte</h2>
          <div className="mt-10 grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-4">
            {temasSoporte.map((t) => (
              <div key={t.titulo} className="card gap-1.5 rounded-[14px] px-6 py-[22px]">
                <h3 className="font-sans text-[17px] font-semibold">{t.titulo}</h3>
                <p className="text-sm leading-normal">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="mx-auto w-full max-w-[860px] px-6 py-16 sm:py-24">
        <h2 className="text-[clamp(28px,3.5vw,36px)] leading-[1.1] font-bold">Preguntas frecuentes</h2>
        <Faq />
      </section>

      <Contacto />
    </>
  );
}
