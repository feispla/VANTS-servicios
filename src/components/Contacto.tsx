import { config } from "../config";

function Canal({ nombre, url }: { nombre: string; url: string }) {
  if (!url) {
    return (
      <span className="btn btn-light cursor-default opacity-70" title="Enlace aún no configurado">
        {nombre} · Próximamente
      </span>
    );
  }
  return (
    <a className="btn btn-light" href={url} target="_blank" rel="noopener noreferrer">
      {nombre}
    </a>
  );
}

export function Contacto() {
  return (
    <section id="contacto" className="bg-accent">
      <div className="wrap flex flex-wrap items-center justify-between gap-8 py-20">
        <div className="flex max-w-[620px] flex-[1_1_480px] flex-col gap-3">
          <h2 className="heading">Empecemos tu web hoy</h2>
          <p className="text-[17px] leading-relaxed text-[#eef0ff]">
            Escríbenos por el canal que prefieras. El asistente responde al instante y un asesor continúa contigo.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Canal nombre="Discord" url={config.discordUrl} />
          <Canal nombre="WhatsApp" url={config.whatsappUrl} />
        </div>
      </div>
    </section>
  );
}
