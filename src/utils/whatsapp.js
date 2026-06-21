import { business } from "../data/business"

export function createWhatsAppLink(message) {
  return `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`
}