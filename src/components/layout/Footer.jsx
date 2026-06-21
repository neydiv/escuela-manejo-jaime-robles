import { FaFacebookF, FaTiktok, FaWhatsapp } from "react-icons/fa"
import { business } from "../../data/business"
import { navigation } from "../../data/navigation"
import { createWhatsAppLink } from "../../utils/whatsapp"

function Footer() {
  const whatsappMessage =
    "Hola, quiero información sobre la Escuela de Manejo Jaime Robles."

  return (
    <footer className="bg-brand-navy px-4 pb-24 pt-12 text-white sm:px-5 md:px-6 md:pb-12">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-10 md:grid-cols-3">
        <div className="min-w-0">
          <img
            src={business.footerLogo}
            alt="Logo de Escuela de Manejo Jaime Robles"
            className="h-auto max-h-20 w-auto max-w-[220px] object-contain"
          />

          <p className="mt-5 max-w-sm text-sm leading-7 text-blue-100 sm:text-base">
            Escuela de manejo en Cieneguilla con clases prácticas,
            asesoramiento y preparación para obtener tu licencia de conducir.
          </p>

          <div className="mt-6 flex items-center gap-3">
            <a
              href={business.socials.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook de Escuela de Manejo Jaime Robles"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-brand-red"
            >
              <FaFacebookF className="h-5 w-5" aria-hidden="true" />
            </a>

            <a
              href={business.socials.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok de Escuela de Manejo Jaime Robles"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-brand-red"
            >
              <FaTiktok className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="min-w-0">
          <h2 className="text-lg font-bold">Enlaces rápidos</h2>

          <nav className="mt-5 grid gap-3" aria-label="Enlaces del footer">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-blue-100 transition hover:text-brand-red"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="min-w-0">
          <h2 className="text-lg font-bold">Contacto</h2>

          <div className="mt-5 space-y-3 text-sm leading-6 text-blue-100">
            <p className="break-words">WhatsApp: {business.phone}</p>
            <p className="break-words">{business.address}</p>
            <p className="break-words">
              Pagos: {business.payments.join(", ")}
            </p>
          </div>

          <a
            href={createWhatsAppLink(whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-red px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-red-700 sm:w-auto"
          >
            <FaWhatsapp className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>Escribir por WhatsApp</span>
          </a>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-7xl border-t border-white/10 pt-6 text-center text-xs leading-6 text-blue-100 sm:text-sm">
        © 2026 Escuela de Manejo Jaime Robles. Todos los derechos reservados.
      </div>
    </footer>
  )
}

export default Footer