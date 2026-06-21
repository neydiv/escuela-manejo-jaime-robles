import { FaWhatsapp } from "react-icons/fa"
import { createWhatsAppLink } from "../../utils/whatsapp"

function PackageCard({ item }) {
  return (
    <article className="relative flex h-full min-w-0 flex-col rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-xl xl:hover:-translate-y-1 sm:p-6">
      {item.badge && (
        <span className="mb-4 inline-flex w-fit max-w-full rounded-full bg-brand-red px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-white sm:text-xs xl:absolute xl:right-5 xl:top-5 xl:mb-0">
          {item.badge}
        </span>
      )}

      <div className="mb-5 min-w-0">
        <h3
          className={`text-xl font-bold leading-tight text-brand-navy sm:text-2xl ${
            item.badge ? "xl:pr-28" : ""
          }`}
        >
          {item.name}
        </h3>

        <p className="mt-4 text-sm leading-7 text-brand-text sm:text-base">
          {item.description}
        </p>
      </div>

      <ul className="mb-6 flex flex-1 flex-col gap-3">
        {item.features.map((feature) => (
          <li
            key={feature}
            className="flex min-w-0 gap-3 text-sm leading-6 text-slate-700"
          >
            <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-blue text-xs font-bold text-white">
              ✓
            </span>
            <span className="min-w-0">{feature}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto rounded-2xl bg-brand-gray p-4">
        <p className="text-sm font-semibold leading-6 text-brand-navy">
          Consulta costos y disponibilidad por WhatsApp.
        </p>
      </div>

      <a
        href={createWhatsAppLink(item.message)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-red px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-red-700"
      >
        <FaWhatsapp className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span>Solicitar información</span>
      </a>
    </article>
  )
}

export default PackageCard