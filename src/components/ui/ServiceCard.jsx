import {
  FaHome,
  FaIdCard,
  FaNotesMedical,
  FaSyncAlt,
  FaBookOpen,
  FaChalkboardTeacher,
  FaBus,
  FaWhatsapp,
  FaClipboardCheck,
} from "react-icons/fa"
import { createWhatsAppLink } from "../../utils/whatsapp"

const icons = {
  home: FaHome,
  license: FaClipboardCheck,
  medical: FaNotesMedical,
  id: FaIdCard,
  refresh: FaSyncAlt,
  book: FaBookOpen,
  teacher: FaChalkboardTeacher,
  bus: FaBus,
}

function ServiceCard({ service }) {
  const Icon = icons[service.icon] || FaClipboardCheck

  return (
    <article className="group flex h-full min-w-0 flex-col rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-brand-blue/30 hover:shadow-xl xl:hover:-translate-y-1 sm:p-6">
      <div className="mb-5 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-blue text-white transition group-hover:bg-brand-red sm:h-14 sm:w-14">
        <Icon className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
      </div>

      <h3 className="text-lg font-bold leading-tight text-brand-navy sm:text-xl">
        {service.title}
      </h3>

      <p className="mt-3 flex-1 text-sm leading-7 text-brand-text sm:text-base">
        {service.description}
      </p>

      <a
        href={createWhatsAppLink(service.message)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full border border-brand-blue px-5 py-3 text-center text-sm font-semibold text-brand-blue transition hover:bg-brand-blue hover:text-white"
      >
        <FaWhatsapp className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span>Consultar</span>
      </a>
    </article>
  )
}

export default ServiceCard