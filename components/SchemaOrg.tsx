import { getSiteUrl } from "@/lib/site";

export function SchemaOrg() {
  const siteUrl = getSiteUrl();
  const data = {
    "@context": "https://schema.org",
    "@type": ["MedicalBusiness", "LocalBusiness"],
    name: "Eren Psikoteknik",
    description:
      "Eren Psikoteknik, Muğla'da T.C. Sağlık Bakanlığı onaylı psikoteknik değerlendirme merkezi.",
    url: siteUrl,
    telephone: "+905551112233",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Örnek Cad. No: 1",
      addressLocality: "Muğla",
      addressCountry: "TR",
    },
    openingHours: ["Mo-Fr 08:00-18:00", "Sa 09:00-14:00"],
    geo: {
      "@type": "GeoCoordinates",
      latitude: 37.210172,
      longitude: 28.356504,
    },
  };

  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

