export const CLINIC_DATA = {
  name: "Dra. Roberta Almeida",
  fullName: "Dra. Roberta Almeida — Odontologia Integrada",
  subtitle: "Reabilitação Oral, Implantes & Estética Dental",
  tagline: "Desde 2012 cuidando de sorrisos e gerações de famílias no Capão Raso, Curitiba, com atenção, calma e excelência técnica.",
  sinceYear: 2012,
  siteUrl: "https://drarobertaalmeida.pages.dev",
  phone: "(41) 98863-7805",
  phoneRaw: "5541988637805",
  instagramHandle: "@draroberta.odontointegrada.cwb",
  instagramUrl: "https://www.instagram.com/draroberta.odontointegrada.cwb/",
  threadsUrl: "https://www.threads.com/@draroberta.odontointegrada.cwb",
  address: {
    neighborhood: "Capão Raso",
    street: "R. José Pereira de Araújo, 261",
    city: "Curitiba",
    state: "PR",
    cep: "81130-190",
    shortAddress: "R. José Pereira de Araújo, 261 — Capão Raso, Curitiba",
    fullAddress: "R. José Pereira de Araújo, 261 — Capão Raso, Curitiba - PR, 81130-190",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=R.+Jose+Pereira+de+Araujo+261+Capao+Raso+Curitiba+PR+81130-190",
    mapsDirectionsUrl: "https://www.google.com/maps/dir/?api=1&destination=R.+Jose+Pereira+de+Araujo,+261+-+Capao+Raso,+Curitiba+-+PR,+81130-190",
    embedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3601.5!2d-49.298!3d-25.495!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94dce38d7c000001%3A0x123456789abcdef!2sR.+Jos%C3%A9+Pereira+de+Ara%C3%BAjo%2C+261+-+Cap%C3%A3o+Raso%2C+Curitiba+-+PR%2C+81130-190!5e0!3m2!1spt-BR!2sbr!4v1710000000000",
  },
  openingHours: [
    { day: "Segunda-feira", hours: "08:00–20:00" },
    { day: "Terça-feira", hours: "08:00–20:00" },
    { day: "Quarta-feira", hours: "08:00–20:00" },
    { day: "Quinta-feira", hours: "08:00–20:00" },
    { day: "Sexta-feira", hours: "08:00–20:00" },
    { day: "Sábado", hours: "08:00–12:00" },
    { day: "Domingo", hours: "Fechado" },
  ],
};

export const getWhatsAppLink = (message?: string) => {
  const defaultMsg = "Olá! Gostaria de agendar uma avaliação com a Dra. Roberta Almeida.";
  const text = encodeURIComponent(message || defaultMsg);
  return `https://wa.me/${CLINIC_DATA.phoneRaw}?text=${text}`;
};
