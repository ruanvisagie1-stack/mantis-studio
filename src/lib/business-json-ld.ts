import { studio } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

// The studio's details in schema.org form, so Google reads the name,
// owner, area, email and phone directly instead of piecing them together
// from page text (owner's details, 2026-11-27). Every value here is also
// shown on the page (footer, contact card), which Google requires.
// No street address: the studio has none to publish.
const business = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#business`,
  name: studio.name,
  url: SITE_URL,
  image: `${SITE_URL}/opengraph-image.jpg`,
  description:
    "Design and development studio in Johannesburg: web design and development, product and UX design, AI agents and automation, and 3D, AI visuals and renders.",
  founder: { "@type": "Person", name: "Ruan Visagie" },
  email: studio.email,
  telephone: studio.phoneHref,
  address: { "@type": "PostalAddress", addressLocality: "Johannesburg", addressRegion: "Gauteng", addressCountry: "ZA" },
  areaServed: { "@type": "City", name: "Johannesburg" },
  priceRange: "From R5,000",
  sameAs: [studio.social.instagram],
};

/** Ready for a <script type="application/ld+json">; `<` escaped per the Next.js JSON-LD guide. */
export const businessJsonLd = JSON.stringify(business).replace(/</g, "\\u003c");
