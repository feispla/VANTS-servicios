import { Link } from "wouter";

export function NotFound() {
  return (
    <section className="wrap flex min-h-[50vh] flex-col items-start justify-center gap-5 py-24">
      <p className="eyebrow">Error 404</p>
      <h1 className="heading">Esta página no existe</h1>
      <p className="sub">Puede que el enlace esté mal escrito o que la página se haya movido.</p>
      <Link href="/" className="btn">Volver al inicio</Link>
    </section>
  );
}
