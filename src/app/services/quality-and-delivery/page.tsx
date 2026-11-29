import type { Metadata } from "next";
import { ServiceDetailPage } from "@/components/services/service-detail";
import { WebPageJsonLd } from "@/components/web-page-json-ld";
import { AlsoAvailableCards } from "@/components/services/also-available-cards";
import { PageTheme } from "@/components/page-theme";

// Quality & Delivery (owner's brief, 2026-11-27): QA/QC, audits and
// project delivery, from the owner's LinkedIn experience (approved copy,
// 2026-11-27). Former employers, clients and named projects are never
// mentioned (owner's rule).
export const metadata: Metadata = {
  alternates: { canonical: "/services/quality-and-delivery" },
  title: "Quality & Delivery: QA/QC, ISO Audits and Project Management | Mantis Studio",
  description:
    "ISO 9001 quality systems, audit readiness, QC and welding inspections, NDT coordination and project delivery for fabrication, manufacturing and construction businesses, from 14 years in QA/QC.",
};

export default function QualityAndDeliveryPage() {
  return (
    <>
      <PageTheme name="quality" />
      <WebPageJsonLd path="/services/quality-and-delivery" name="Quality and Delivery" />
      <ServiceDetailPage
        page={{
          // Quality has shapes no other page uses (owner, 2026-11-29):
          // 8-10 on the three cards above, 11-14 on the boxes.
          shapeStart: 11,
          title: "Quality is designed in, not checked at the end. The inspection standard we started with, brought to every build and audit.",
          // The three services at a glance, moved from the Services page
          // (owner, 2026-11-28); the written detail follows.
          overview: (
            <div>
              <h2 className="sr-only">Services</h2>
              <AlsoAvailableCards />
            </div>
          ),
          hero: {
            base: "/services/quality-and-delivery/hero-cleanroom",
            alt: "Two technicians in white cleanroom suits, hoods and masks work on an open aluminium instrument frame packed with braided steel hoses, brass fittings and a gold circuit board, one lifting a black perforated panel while the other watches.",
          },
          intro:
            "Quality is where Mantis Studio began. Our founder, Ruan Visagie, spent 14 years in quality, from QC trainee to QA/QC manager, on power station, energy, mining and fabrication projects across South Africa. He ran the quality management system, the inspection team and the audits. We still help fabrication, manufacturing and construction businesses get quality and delivery right.",
          // The founder's story continues on Who We Are (owner, 2026-11-29).
          link: { href: "/about", label: "More about Ruan and the studio on Who We Are →" },
          sections: [
            {
              title: "Experience",
              paragraphs: [
                "Fourteen years, from 2012 to 2026: QC trainee, QC inspector, senior QC inspector and, from 2021, QA/QC manager, leading a team of inspectors and NDT personnel. Work covered power stations, pump storage schemes, mining and paper mill projects, alongside third-party inspection authorities and regulators.",
              ],
            },
            {
              title: "Who it is for",
              paragraphs: [
                "Small and medium fabrication, manufacturing, construction, mining and energy businesses that need to get ready for an audit, want an independent quality check, or need someone to run quality and delivery on a project.",
              ],
            },
            {
              title: "The same standard in design work",
              paragraphs: [
                "That background is also why every Mantis Studio design project is checked against its brief before it is called finished: nothing ships until it holds up.",
              ],
            },
            // "What this covers" goes last (owner, 2026-11-29): it is the
            // tallest box, and short boxes stacked over it left its list
            // showing under the pile.
            {
              title: "What this covers",
              paragraphs: [],
              // One line per item (owner, 2026-11-29: shorter, so the box is smaller).
              items: [
                { label: "Quality management systems", text: ": ISO 9001 set-up and upkeep" },
                { label: "Audit readiness", text: ": client, third-party and certification audits" },
                { label: "QC inspections", text: ": fit-up to final, WPS/PQR and welder checks" },
                { label: "NDT coordination", text: ": RT, UT, MT and PT, witnessed and checked" },
                { label: "Non-conformances", text: ": NCRs, root cause and corrective action" },
                { label: "Documentation", text: ": ITPs, traceability and final data books" },
                { label: "Project delivery", text: ": quality from tender to handover" },
              ],
            },
          ],
        }}
      />
    </>
  );
}
