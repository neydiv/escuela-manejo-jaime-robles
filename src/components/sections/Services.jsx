import { services } from "../../data/services"
import ServiceCard from "../ui/ServiceCard"

function Services() {
  return (
    <section
      id="servicios"
      className="bg-white px-4 py-14 sm:px-5 sm:py-16 md:px-6 md:py-20"
    >
      <div className="mx-auto w-full max-w-7xl">
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-wide text-brand-red sm:text-sm">
              Servicios adicionales
            </p>

            <h2 className="mt-3 text-2xl font-extrabold leading-tight text-brand-navy sm:text-3xl md:text-4xl xl:text-5xl">
              Más que clases de manejo
            </h2>
          </div>

          <p className="text-[15px] leading-7 text-brand-text sm:text-lg sm:leading-8">
            Además de las prácticas de manejo, brindamos orientación para el
            proceso de licencia, teoría, revalidación, recategorización y
            capacitaciones para conductores.
          </p>
        </div>

        <div className="mt-10 grid w-full grid-cols-1 gap-5 sm:mt-12 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services