import { config } from "../config";

export function Contacto() {
  return (
    <section id="contacto" className="border-t border-edge bg-gradient-to-r from-[#2e2a8a] via-accent to-[#3b33b8]">
      <div className="wrap flex flex-wrap items-center justify-between gap-8 py-16">
        <div className="flex max-w-[600px] flex-col gap-2.5">
          <h2 className="heading">Empecemos tu web hoy</h2>
          <p className="text-[16.5px] leading-relaxed text-[#eef0ff]">
            Escríbenos por WhatsApp o abre el asistente abajo a la derecha. Te respondemos al instante con propuesta y fecha de entrega.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          {config.whatsappUrl && (
            <a className="btn btn-light px-6 py-3" href={config.whatsappUrl} target="_blank" rel="noopener noreferrer">
              Escribir por WhatsApp →
            </a>
          )}
          {config.discordUrl && (
            <a className="btn border border-white/25 bg-black/20 px-6 py-3 hover:bg-black/35" href={config.discordUrl} target="_blank" rel="noopener noreferrer">
              Unirse a Discord
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
