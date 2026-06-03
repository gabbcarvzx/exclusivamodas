export const siteConfig = {
  name: "Exclusiva Moda Feminina",
  shortName: "Exclusiva Moda",
  description:
    "Moda feminina premium em São Lourenço da Mata, com vestidos, conjuntos, blusas e looks selecionados para mulheres que buscam elegância e estilo.",
  instagramUrl: "https://www.instagram.com/exclusiiva_moda/",
  address: {
    street: "Av. Dr Francisco Correia, 1333",
    district: "Centro",
    city: "São Lourenço da Mata",
    state: "PE",
    reference: "Ao lado da Casa do Nordeste",
    full:
      "Av. Dr Francisco Correia, 1333, Centro, São Lourenço da Mata - PE",
  },
  hours: ["Segunda a sábado: 9h às 18h", "Domingo: consulte pelo WhatsApp"],
  whatsapp: {
    phone: "",
    defaultMessage:
      "Olá! Quero conhecer os looks da Exclusiva Moda Feminina.",
    productMessage:
      "Olá! Tenho interesse nesta peça da Exclusiva Moda Feminina.",
  },
  maps: {
    searchUrl:
      "https://www.google.com/maps/search/?api=1&query=Av.%20Dr%20Francisco%20Correia%2C%201333%2C%20Centro%2C%20Sao%20Lourenco%20da%20Mata%20-%20PE",
    embedUrl:
      "https://www.google.com/maps?q=Av.%20Dr%20Francisco%20Correia%2C%201333%2C%20Centro%2C%20Sao%20Lourenco%20da%20Mata%20-%20PE&output=embed",
  },
} as const;

export function makeWhatsAppUrl(
  message: string = siteConfig.whatsapp.defaultMessage
) {
  const configuredPhone =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? siteConfig.whatsapp.phone;
  const phone = configuredPhone.replace(/\D/g, "");
  const encodedMessage = encodeURIComponent(message);

  return phone
    ? `https://wa.me/${phone}?text=${encodedMessage}`
    : `https://wa.me/?text=${encodedMessage}`;
}
