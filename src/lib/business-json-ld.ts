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

/** A page's WebPage node. dateModified is the site-wide SITE_UPDATED,
 *  the same date the footer shows on every page. */
function webPageNode(path: string, name: string) {
  const url = `${SITE_URL}${path}`;
  return {
    "@type": "WebPage",
    "@id": `${url}/#webpage`,
    url,
    name,
    // Full objects, not bare @id references: other pages don't carry the
    // home graph those ids point to, and Google reads each page alone.
    isPartOf: { "@type": "WebSite", "@id": website["@id"], name: website.name, url: website.url },
    author: founder,
    dateModified: SITE_UPDATED,
  };
}

const homePage = webPageNode("", "Web Design and Development in Johannesburg | Mantis Studio");

const graph = { "@context": "https://schema.org", "@graph": [business, founder, website, homePage] };

/** Ready for a <script type="application/ld+json">; `<` escaped per the Next.js JSON-LD guide. */
export const businessJsonLd = JSON.stringify(graph).replace(/</g, "\\u003c");

/** WebPage JSON-LD for any page but home (which has the full graph above),
 *  so every page carries its author and update date (geo G-DATES, 2026-11-28). */
export function webPageJsonLd(path: string, name: string): string {
  return JSON.stringify({ "@context": "https://schema.org", ...webPageNode(path, name) }).replace(/</g, "\\u003c");
}
