import { packages } from "../../data/packages"
import PackageCard from "../ui/PackageCard"

function Packages() {
  return (
    <section
      id="paquetes"
      className="bg-brand-gray px-4 py-14 sm:px-5 sm:py-16 md:px-6 md:py-20"
    >
      <div className="mx-auto w-full max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-wide text-brand-red sm:text-sm">
            Paquetes disponibles
          </p>

          <h2 className="mt-3 text-2xl font-extrabold leading-tight text-brand-navy sm:text-3xl md:text-4xl xl:text-5xl">
            Elige el tipo de preparación que necesitas
          </h2>

          <p className="mt-4 text-[15px] leading-7 text-brand-text sm:mt-5 sm:text-lg sm:leading-8">
            Contamos con clases por hora y paquetes de preparación para aprender
            a manejar, reforzar tu práctica o recibir asesoramiento durante el
            proceso para obtener tu licencia de conducir.
          </p>
        </div>

        <div className="mt-10 grid w-full grid-cols-1 gap-5 sm:mt-12 md:grid-cols-2 xl:grid-cols-3">
          {packages.map((item) => (
            <PackageCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Packages