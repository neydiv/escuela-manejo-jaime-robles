import {
  FaBookOpen,
  FaClock,
  FaHandshake,
  FaMapMarkerAlt,
  FaShieldAlt,
  FaUserCheck,
} from "react-icons/fa"

const icons = {
  shield: FaShieldAlt,
  user: FaUserCheck,
  clock: FaClock,
  handshake: FaHandshake,
  book: FaBookOpen,
  map: FaMapMarkerAlt,
}

function BenefitCard({ benefit }) {
  const Icon = icons[benefit.icon] || FaShieldAlt

  return (
    <article className="min-w-0 rounded-3xl border border-white/10 bg-white/10 p-5 backdrop-blur transition hover:bg-white/15 xl:hover:-translate-y-1 sm:p-6">
      <div className="mb-5 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-red text-white sm:h-14 sm:w-14">
        <Icon className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
      </div>

      <h3 className="text-lg font-bold leading-tight text-white sm:text-xl">
        {benefit.title}
      </h3>

      <p className="mt-3 text-sm leading-7 text-blue-100 sm:text-base">
        {benefit.description}
      </p>
    </article>
  )
}

export default BenefitCard