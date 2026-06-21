import { FaMapMarkerAlt, FaRoute, FaWhatsapp } from "react-icons/fa"
import { business } from "../../data/business"
import { createWhatsAppLink } from "../../utils/whatsapp"

function Location() {
  const whatsappMessage =
    "Hola, quiero consultar la ubicación de la Escuela de Manejo Jaime Robles."

  return (
    <section
      id="ubicacion"
      className="bg-white px-4 py-14 sm:px-5 sm:py-16 md:px-6 md:py-20"
    >
      <div className="mx-auto w-full max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-wide text-brand-red sm:text-sm">
              Ubicación
            </p>

            <h2 className="mt-3 text-2xl font-extrabold leading-tight text-brand-navy sm:text-3xl md:text-4xl xl:text-5xl">
              Encuéntranos en Cieneguilla
            </h2>

            <p className="mt-5 text-[15px] leading-7 text-brand-text sm:text-lg sm:leading-8">
              Estamos ubicados en Tambo Viejo, Cieneguilla. Puedes escribirnos
              por WhatsApp para recibir indicaciones, consultar disponibilidad
              o coordinar tus clases de manejo.
            </p>

            <div className="mt-7 rounded-3xl border border-slate-200 bg-brand-gray p-5 sm:mt-8 sm:p-6">
              <div className="flex min-w-0 gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-blue text-white">
                  <FaMapMarkerAlt className="h-5 w-5" aria-hidden="true" />
                </div>

                <div className="min-w-0">
                  <h3 className="text-lg font-bold leading-tight text-brand-navy sm:text-xl">
                    Dirección
                  </h3>

                  <p className="mt-2 break-words text-sm leading-7 text-brand-text sm:text-base">
                    {business.address}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-4">
              <a
                href={business.mapDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-blue px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-brand-light-blue sm:w-auto"
              >
                <FaRoute className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>Cómo llegar</span>
              </a>

              <a
                href={createWhatsAppLink(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-brand-red px-6 py-3 text-center text-sm font-semibold text-brand-red transition hover:bg-brand-red hover:text-white sm:w-auto"
              >
                <FaWhatsapp className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>Consultar ubicación</span>
              </a>
            </div>
          </div>

          <div className="min-w-0 overflow-hidden rounded-3xl border border-slate-200 bg-brand-gray shadow-sm">
            <iframe
              title="Mapa de ubicación de Escuela de Manejo Jaime Robles en Cieneguilla"
              src={business.mapEmbedUrl}
              className="h-[300px] w-full border-0 sm:h-[360px] md:h-[420px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Location