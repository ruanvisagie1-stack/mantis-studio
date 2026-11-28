import { studio } from "@/lib/content";
import { SITE_UPDATED, SITE_URL } from "@/lib/site";

// The studio's details in schema.org form, so Google reads the name,
// owner, area, email and phone directly instead of piecing them together
// from page text (owner's details, 2026-11-27). Every value here is also
// shown on the page (footer, contact card), which Google requires.
// No street address: the studio has none to publish.
const founder = { "@type": "Person", "@id": `${SITE_URL}/about#ruan-visagie`, name: "Ruan Visagie", url: `${SITE_URL}/about` };

const business = {
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#business`,
  name: studio.name,
  url: SITE_URL,
  image: `${SITE_URL}/opengraph-image.jpg`,
  description:
    "Design and development studio in Johannesburg: web design and development, product and UX design, AI agents and automation, and 3D, AI visuals and renders.",
  founder: { "@id": founder["@id"] },
  email: studio.email,
  telephone: studio.phoneHref,
  address: { "@type": "PostalAddress", addressLocality: "Johannesburg", addressRegion: "Gauteng", addressCountry: "ZA" },
  areaServed: { "@type": "City", name: "Johannesburg" },
  priceRange: "From R5,000",
  sameAs: [studio.social.linkedin, studio.social.instagram],
};

// WebSite and WebPage (geo audit, 2026-11-27): the site's name for AI
// search, plus who made the home page and when it last changed.
const website = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: studio.name,
  url: SITE_URL,
  inLanguage: "en-ZA",
  publisher: { "@id": business["@id"] },
};

const homePage = {
  "@type": "WebPage",
  "@id": `${SITE_URL}/#webpage`,
  url: SITE_URL,
  name: "Web Design and Development in Johannesburg | Mantis Studio",
  isPartOf: { "@id": website["@id"] },
  about: { "@id": business["@id"] },
  author: { "@id": founder["@id"] },
  dateModified: SITE_UPDATED,
};

const graph = { "@context": "https://schema.org", "@graph": [business, founder, website, homePage] };

/** Ready for a <script type="application/ld+json">; `<` escaped per the Next.js JSON-LD guide. */
export const businessJsonLd = JSON.stringify(graph).replace(/</g, "\\u003c");
