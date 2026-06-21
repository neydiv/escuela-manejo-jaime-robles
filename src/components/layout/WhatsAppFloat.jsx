import { FaWhatsapp } from "react-icons/fa"
import { createWhatsAppLink } from "../../utils/whatsapp"

function WhatsAppFloat() {
  const whatsappMessage =
    "Hola, quiero información sobre las clases de manejo en Cieneguilla."

  return (
    <a
      href={createWhatsAppLink(whatsappMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribir por WhatsApp a Escuela de Manejo Jaime Robles"
      className="group fixed bottom-4 right-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-green-600 text-white shadow-xl shadow-black/25 transition duration-300 hover:bg-green-700 active:scale-95 sm:bottom-6 sm:right-5 sm:h-16 sm:w-16 md:right-6"
    >
      <span className="absolute inset-0 -z-10 rounded-full bg-green-500 opacity-50 animate-ping motion-reduce:animate-none" />

      <span className="absolute inset-0 rounded-full bg-green-600 transition duration-300 group-hover:bg-green-700" />

      <FaWhatsapp
        className="relative z-10 h-8 w-8 sm:h-9 sm:w-9"
        aria-hidden="true"
      />
    </a>
  )
}

export default WhatsAppFloat