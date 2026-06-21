import { useState } from "react"
import { business } from "../../data/business"
import { navigation } from "../../data/navigation"
import { createWhatsAppLink } from "../../utils/whatsapp"

function Header() {
  const [isOpen, setIsOpen] = useState(false)

  const whatsappMessage =
    "Hola, quiero información sobre las clases de manejo en Cieneguilla."

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur">
      <nav
        className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-3 px-4 sm:h-[72px] md:px-6 xl:h-20"
        aria-label="Navegación principal"
      >
        <a
          href="#inicio"
          onClick={() => setIsOpen(false)}
          className="flex min-w-0 flex-1 items-center xl:flex-none"
          aria-label="Ir al inicio"
        >
          <img
            src={business.logo}
            alt="Logo de Escuela de Manejo Jaime Robles"
            className="h-auto max-h-11 w-auto max-w-[170px] object-contain sm:max-h-14 sm:max-w-[230px] md:max-w-[260px] xl:max-h-20 xl:max-w-[300px]"
          />
        </a>

        <div className="hidden min-w-0 items-center justify-center gap-5 xl:flex">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-sm font-semibold text-brand-navy transition hover:text-brand-red"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden shrink-0 items-center xl:flex">
          <a
            href={createWhatsAppLink(whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap rounded-full bg-brand-red px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
          >
            WhatsApp
          </a>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-300 text-brand-navy transition hover:border-brand-red hover:text-brand-red xl:hidden"
          aria-label={
            isOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"
          }
          aria-expanded={isOpen}
        >
          <span className="text-2xl leading-none">{isOpen ? "×" : "☰"}</span>
        </button>
      </nav>

      {isOpen && (
        <div className="max-h-[calc(100vh-64px)] overflow-y-auto border-t border-slate-200 bg-white px-4 py-4 shadow-lg sm:max-h-[calc(100vh-72px)] md:px-6 xl:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-2">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="rounded-xl px-4 py-3 text-sm font-semibold text-brand-navy transition hover:bg-brand-gray hover:text-brand-red"
              >
                {item.label}
              </a>
            ))}

            <a
              href={createWhatsAppLink(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 rounded-full bg-brand-red px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-red-700"
            >
              Escribir por WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  )
}

export default Header