const PHONE = "50370047971";
const BASE_MESSAGE =
  "Hola, quiero agendar un lavado a domicilio con lávamelo todo";

export function whatsappLink(suffix?: string): string {
  const message = suffix ? `${BASE_MESSAGE} - ${suffix}` : BASE_MESSAGE;
  return `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;
}

export function whatsappLinkCustom(message: string): string {
  return `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;
}
