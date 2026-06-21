import {
  FaEnvelope,
  FaMapMarkerAlt,
  FaMoneyBillWave,
  FaPhoneAlt,
  FaWhatsapp,
} from "react-icons/fa"
import { business } from "../../data/business"
import { createWhatsAppLink } from "../../utils/whatsapp"

function Contact() {
  const whatsappMessage =
    "Hola, quiero información sobre las clases, paquetes y horarios de la Escuela de Manejo Jaime Robles."

  return (
    <section
      id="contacto"
      className="bg-brand-gray px-4 py-14 sm:px-5 sm:py-16 md:px-6 md:py-20"
    >
      <div className="mx-auto w-full max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-wide text-brand-red sm:text-sm">
            Contacto
          </p>

          <h2 className="mt-3 text-2xl font-extrabold leading-tight text-brand-navy sm:text-3xl md:text-4xl xl:text-5xl">
            Escríbenos y coordina tus clases de manejo
          </h2>

          <p className="mt-4 text-[15px] leading-7 text-brand-text sm:mt-5 sm:text-lg sm:leading-8">
            Resolvemos tus dudas sobre paquetes, horarios, ubicación, formas de
            pago y asesoramiento para obtener tu licencia de conducir.
          </p>
        </div>

        <div className="mt-10 grid w-full grid-cols-1 gap-5 sm:mt-12 md:grid-cols-2">
          <article className="flex min-w-0 gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:gap-5 sm:p-6">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-blue text-white sm:h-14 sm:w-14">
              <FaWhatsapp className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
            </div>

            <div className="min-w-0">
              <h3 className="text-lg font-bold leading-tight text-brand-navy sm:text-xl">
                WhatsApp
              </h3>

              <p className="mt-3 text-sm leading-7 text-brand-text sm:text-base">
                {business.phone}
              </p>
            </div>
          </article>

          <article className="flex min-w-0 gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:gap-5 sm:p-6">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-blue text-white sm:h-14 sm:w-14">
              <FaEnvelope className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
            </div>

            <div className="min-w-0">
              <h3 className="text-lg font-bold leading-tight text-brand-navy sm:text-xl">
                Correo
              </h3>

              <a
                href={`mailto:${business.email}`}
                className="mt-3 block break-all text-sm leading-7 text-brand-text transition hover:text-brand-red sm:text-base"
              >
                {business.email}
              </a>
            </div>
          </article>

          <article className="flex min-w-0 gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:gap-5 sm:p-6">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-blue text-white sm:h-14 sm:w-14">
              <FaMapMarkerAlt className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
            </div>

            <div className="min-w-0">
              <h3 className="text-lg font-bold leading-tight text-brand-navy sm:text-xl">
                Ubicación
              </h3>

              <p className="mt-3 break-words text-sm leading-7 text-brand-text sm:text-base">
                {business.address}
              </p>
            </div>
          </article>

          <article className="flex min-w-0 gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:gap-5 sm:p-6">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-blue text-white sm:h-14 sm:w-14">
              <FaMoneyBillWave className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
            </div>

            <div className="min-w-0">
              <h3 className="text-lg font-bold leading-tight text-brand-navy sm:text-xl">
                Formas de pago
              </h3>

              <div className="mt-4 flex flex-wrap gap-2">
                {business.payments.map((payment) => (
                  <span
                    key={payment}
                    className="rounded-full bg-brand-gray px-3 py-2 text-xs font-semibold text-brand-navy sm:px-4 sm:text-sm"
                  >
                    {payment}
                  </span>
                ))}
              </div>
            </div>
          </article>
        </div>

        <div className="mt-10 rounded-3xl bg-brand-navy p-5 text-center text-white sm:mt-12 sm:p-8 md:p-10">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-brand-red sm:h-16 sm:w-16">
            <FaPhoneAlt className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
          </div>

          <h3 className="text-xl font-bold leading-tight sm:text-2xl md:text-3xl">
            Atención directa por WhatsApp
          </h3>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-blue-100 sm:text-base">
            Consulta disponibilidad, horarios y requisitos. Te atenderemos
            directamente para ayudarte a elegir el paquete adecuado.
          </p>

          <a
            href={createWhatsAppLink(whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-red px-7 py-3 text-center text-sm font-semibold text-white transition hover:bg-red-700 sm:w-auto"
          >
            <FaWhatsapp className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>Escribir por WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  )
}

export default Contact