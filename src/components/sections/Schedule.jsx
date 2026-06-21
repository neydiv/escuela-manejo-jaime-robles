import { FaCalendarAlt, FaWhatsapp } from "react-icons/fa"
import { schedules } from "../../data/schedule"
import { business } from "../../data/business"
import { createWhatsAppLink } from "../../utils/whatsapp"

function Schedule() {
  const whatsappMessage =
    "Hola, quiero consultar los horarios disponibles para clases de manejo."

  return (
    <section
      id="horarios"
      className="bg-brand-gray px-4 py-14 sm:px-5 sm:py-16 md:px-6 md:py-20"
    >
      <div className="mx-auto w-full max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-wide text-brand-red sm:text-sm">
              Horarios de atención
            </p>

            <h2 className="mt-3 text-2xl font-extrabold leading-tight text-brand-navy sm:text-3xl md:text-4xl xl:text-5xl">
              Coordina tus clases según tu disponibilidad
            </h2>

            <p className="mt-5 text-[15px] leading-7 text-brand-text sm:text-lg sm:leading-8">
              Contamos con horarios flexibles para prácticas de manejo e
              información. La coordinación se realiza directamente por WhatsApp.
            </p>

            <a
              href={createWhatsAppLink(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-red px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-red-700 sm:w-auto"
            >
              <FaWhatsapp className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>Consultar horario</span>
            </a>
          </div>

          <div className="grid w-full grid-cols-1 gap-5 md:grid-cols-2">
            {schedules.map((schedule) => (
              <article
                key={schedule.id}
                className="min-w-0 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
              >
                <div className="mb-5 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-blue text-white sm:h-14 sm:w-14">
                  <FaCalendarAlt className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
                </div>

                <h3 className="text-xl font-bold leading-tight text-brand-navy sm:text-2xl">
                  {schedule.title}
                </h3>

                <div className="mt-5 space-y-4 sm:mt-6 sm:space-y-5">
                  {schedule.items.map((item) => (
                    <div
                      key={`${item.days}-${item.hours}`}
                      className="min-w-0 rounded-2xl bg-brand-gray p-4"
                    >
                      <p className="font-semibold leading-6 text-brand-navy">
                        {item.days}
                      </p>

                      <p className="mt-1 text-sm leading-6 text-brand-text sm:text-base">
                        {item.hours}
                      </p>
                    </div>
                  ))}
                </div>
              </article>
            ))}

            <article className="min-w-0 rounded-3xl bg-brand-navy p-5 text-white shadow-sm sm:p-6 md:col-span-2">
              <p className="text-xs font-bold uppercase tracking-wide text-red-200 sm:text-sm">
                Contacto directo
              </p>

              <h3 className="mt-3 text-xl font-bold leading-tight sm:text-2xl">
                Agenda tus clases por WhatsApp
              </h3>

              <p className="mt-3 text-sm leading-7 text-blue-100 sm:text-base">
                Escríbenos al {business.phone} para consultar disponibilidad,
                paquetes, formas de pago y horarios.
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Schedule