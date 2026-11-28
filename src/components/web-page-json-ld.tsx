import { webPageJsonLd } from "@/lib/business-json-ld";

type Props = { path: string; name: string };

/** The page's WebPage JSON-LD (author + dateModified); see lib/business-json-ld.ts. */
export function WebPageJsonLd({ path, name }: Props) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: webPageJsonLd(path, name) }} />;
}
