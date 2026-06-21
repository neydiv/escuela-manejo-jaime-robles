import { benefits } from "../../data/benefits"
import BenefitCard from "../ui/BenefitCard"
import { business } from "../../data/business"
import { createWhatsAppLink } from "../../utils/whatsapp"

function Benefits() {
  const whatsappMessage =
    "Hola, quiero información sobre los beneficios y paquetes de la Escuela de Manejo Jaime Robles."

  return (
    <section
      id="beneficios"
      className="relative overflow-hidden bg-brand-navy px-4 py-14 text-white sm:px-5 sm:py-16 md:px-6 md:py-20"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(225,29,46,0.25),transparent_35%)]" />

      <div className="relative mx-auto w-full max-w-7xl">
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-wide text-red-200 sm:text-sm">
              ¿Por qué elegirnos?
            </p>

            <h2 className="mt-3 text-2xl font-extrabold leading-tight sm:text-3xl md:text-4xl xl:text-5xl">
              Aprende con seguridad, práctica y acompañamiento
            </h2>
          </div>

          <div className="min-w-0">
            <p className="text-[15px] leading-7 text-blue-100 sm:text-lg sm:leading-8">
              En {business.shortName}, las clases están pensadas para que el
              alumno gane confianza al manejar, reciba orientación clara y pueda
              avanzar de forma segura durante su preparación.
            </p>

            <a
              href={createWhatsAppLink(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-brand-red px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-red-700 sm:w-auto"
            >
              Consultar disponibilidad
            </a>
          </div>
        </div>

        <div className="mt-10 grid w-full grid-cols-1 gap-5 sm:mt-12 md:grid-cols-2 xl:grid-cols-3">
          {benefits.map((benefit) => (
            <BenefitCard key={benefit.id} benefit={benefit} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Benefits