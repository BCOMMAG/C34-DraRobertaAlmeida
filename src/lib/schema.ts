import { CLINIC_DATA } from "@/data/clinic";
import { GOOGLE_REVIEWS } from "@/data/reviews";

export function generateClinicSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Dentist", "MedicalBusiness", "LocalBusiness"],
    "@id": `${CLINIC_DATA.siteUrl}/#clinic`,
    name: CLINIC_DATA.fullName,
    alternateName: CLINIC_DATA.name,
    description: CLINIC_DATA.tagline,
    url: CLINIC_DATA.siteUrl,
    logo: `${CLINIC_DATA.siteUrl}/logo.webp`,
    image: [
      `${CLINIC_DATA.siteUrl}/og-image.jpg`,
      `${CLINIC_DATA.siteUrl}/foto-perfil.webp`,
      `${CLINIC_DATA.siteUrl}/hero_desktop.webp`,
      `${CLINIC_DATA.siteUrl}/Cl%C3%ADnica/1.webp`,
      `${CLINIC_DATA.siteUrl}/Cl%C3%ADnica/2.webp`,
    ],
    telephone: CLINIC_DATA.phone,
    foundingDate: "2012",
    priceRange: "$$",
    sameAs: [CLINIC_DATA.instagramUrl, CLINIC_DATA.threadsUrl],
    address: {
      "@type": "PostalAddress",
      streetAddress: CLINIC_DATA.address.street,
      addressLocality: CLINIC_DATA.address.city,
      addressRegion: CLINIC_DATA.address.state,
      postalCode: CLINIC_DATA.address.cep,
      addressCountry: "BR",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: -25.495,
      longitude: -49.298,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "20:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday"],
        opens: "08:00",
        closes: "12:00",
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: GOOGLE_REVIEWS.length.toString(),
      bestRating: "5",
      worstRating: "1",
    },
    review: GOOGLE_REVIEWS.slice(0, 5).map((rev) => ({
      "@type": "Review",
      author: {
        "@type": "Person",
        name: rev.author,
      },
      reviewRating: {
        "@type": "Rating",
        ratingValue: rev.rating.toString(),
      },
      reviewBody: rev.comment,
    })),
    medicalSpecialty: [
      "Dentistry",
      "Implantology",
      "Orthodontics",
      "Prosthodontics",
      "Endodontics",
      "OralSurgery",
    ],
  };
}
