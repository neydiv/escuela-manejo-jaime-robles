import { business } from "../../data/business"
import { stats } from "../../data/stats"
import { createWhatsAppLink } from "../../utils/whatsapp"

function Hero() {
  const whatsappMessage =
    "Hola, quiero información sobre las clases de manejo en Cieneguilla."

  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-gradient-to-br from-brand-navy via-brand-blue to-slate-950 px-4 pb-14 pt-24 text-white sm:px-5 sm:pb-16 sm:pt-28 md:px-6 md:pb-20 md:pt-32 xl:pb-28"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(225,29,46,0.28),transparent_35%)]" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-10 xl:grid-cols-2 xl:gap-12">
        <div className="w-full min-w-0">
          <p className="mb-4 inline-flex max-w-full rounded-full border border-white/20 bg-white/10 px-3 py-2 text-[10px] font-semibold uppercase tracking-wide text-white shadow-sm backdrop-blur min-[360px]:text-[11px] sm:px-4 sm:text-sm">
            Escuela de manejo en Cieneguilla
          </p>

          <h1 className="max-w-3xl text-[1.9rem] font-extrabold leading-tight min-[360px]:text-[2.1rem] sm:text-5xl md:text-6xl">
            <span className="hero-gradient-text">{business.slogan}</span>
          </h1>

          <p className="mt-5 max-w-2xl text-[15px] leading-7 text-blue-100 sm:text-lg sm:leading-8">
            {business.description}
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
            <a
              href={createWhatsAppLink(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full rounded-full bg-brand-red px-6 py-3 text-center text-sm font-semibold text-white shadow-lg shadow-red-950/30 transition hover:bg-red-700 sm:w-auto sm:text-base"
            >
              Escribir por WhatsApp
            </a>

            <a
              href="#paquetes"
              className="w-full rounded-full border border-white/30 px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-white hover:text-brand-navy sm:w-auto sm:text-base"
            >
              Ver paquetes
            </a>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-3 text-sm text-blue-100 min-[420px]:grid-cols-3 sm:gap-4">
            {stats.map((stat) => (
              <div
                key={stat.id}
                className="min-w-0 rounded-2xl border border-white/10 bg-white/5 p-4 text-center transition hover:bg-white/10 min-[420px]:text-left xl:hover:-translate-y-1"
              >
                <strong className="block text-2xl font-extrabold text-white">
                  {stat.value}
                </strong>
                <span className="block leading-5">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mx-auto w-full max-w-xl min-w-0 md:max-w-2xl xl:max-w-xl">
          <div className="hero-image-frame rounded-[2rem] transition duration-500 xl:hover:-translate-y-2">
            <div className="relative z-10 overflow-hidden rounded-[2rem] bg-white/10 p-2 shadow-2xl sm:p-3">
              <div className="group relative overflow-hidden rounded-[1.5rem]">
                <img
                  src={business.heroImage}
                  alt="Vehículo de instrucción de la Escuela de Manejo Jaime Robles"
                  className="h-[260px] w-full rounded-[1.5rem] object-cover object-center transition duration-700 group-hover:scale-105 min-[360px]:h-[290px] sm:h-[360px] md:h-[430px] xl:h-[440px]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/55 via-brand-navy/10 to-transparent" />

                <div className="absolute left-3 top-3 max-w-[calc(100%-24px)] rounded-full border border-white/20 bg-brand-navy/85 px-3 py-2 shadow-lg backdrop-blur sm:left-5 sm:top-5 sm:px-4">
                  <p className="text-[10px] font-bold uppercase tracking-wide text-white sm:text-xs md:text-sm">
                    Vehículo de instrucción
                  </p>
                </div>

                <div className="absolute bottom-4 left-4 h-1 w-16 rounded-full bg-brand-red shadow-lg shadow-red-950/40 sm:bottom-5 sm:left-5 sm:w-24" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero