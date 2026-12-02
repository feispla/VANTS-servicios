import { preguntas } from "../data/catalogo";

export function Faq() {
  return (
    <div className="mt-6 flex flex-col gap-3">
      {preguntas.map((p, i) => (
        <details key={p.q} open={i === 0} className="group rounded-[14px] border border-line bg-card">
          <summary className="flex min-h-[60px] cursor-pointer list-none items-center justify-between gap-4 px-[22px] py-[18px] text-[17px] font-semibold text-white [&::-webkit-details-marker]:hidden">
            <span>{p.q}</span>
            <span aria-hidden="true" className="text-[22px] text-soft group-open:hidden">+</span>
            <span aria-hidden="true" className="hidden text-[22px] text-soft group-open:inline">−</span>
          </summary>
          <p className="px-[22px] pb-5 text-[15px] leading-relaxed text-muted">{p.a}</p>
        </details>
      ))}
    </div>
  );
}
