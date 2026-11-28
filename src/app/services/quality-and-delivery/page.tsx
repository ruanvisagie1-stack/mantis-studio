import type { Metadata } from "next";
import { ServiceDetailPage } from "@/components/services/service-detail";
import { quoteSection } from "@/lib/answers";
import { WebPageJsonLd } from "@/components/web-page-json-ld";
import { AlsoAvailableCards } from "@/components/services/also-available-cards";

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
      <WebPageJsonLd path="/services/quality-and-delivery" name="Quality and Delivery" />
      <ServiceDetailPage
        page={{
          title: "Quality and Delivery",
          // The three services at a glance, moved from the Services page
          // (owner, 2026-11-28); the written detail follows.
          overview: (
            <div>
              <h2 className="sr-only">Services</h2>
              <AlsoAvailableCards />
            </div>
          ),
          router: {
            id: "router-8",
            side: "left",
            className: "w-52 self-end sm:w-60 lg:w-72 lg:self-end",
          },
          hero: {
            base: "/services/quality-and-delivery/hero-cleanroom",
            alt: "Two technicians in white cleanroom suits, hoods and masks work on an open aluminium instrument frame packed with braided steel hoses, brass fittings and a gold circuit board, one lifting a black perforated panel while the other watches.",
          },
          intro:
            "Before Mantis Studio, I spent 14 years in quality, from QC trainee to QA/QC manager, on power station, energy, mining and fabrication projects across South Africa. I ran the quality management system, the inspection team and the audits. Mantis Studio still helps fabrication, manufacturing and construction businesses get quality and delivery right.",
          sections: [
            {
              title: "What this covers",
              paragraphs: [],
              items: [
                {
                  label: "Quality management systems",
                  text: ": setting up and maintaining a QMS in line with ISO 9001 and your clients' specifications",
                },
                {
                  label: "Audit readiness",
                  text: ": preparing for client, third-party and certification audits, and managing them on the day",
                },
                {
                  label: "QC inspections",
                  text: ": fit-up, in-process and final inspections, welding procedure (WPS/PQR) reviews and welder qualification checks against ASME, AWS, API and SANS codes",
                },
                {
                  label: "NDT coordination",
                  text: ": planning and witnessing RT, UT, MT and PT, and checking results against acceptance criteria",
                },
                {
                  label: "Non-conformances",
                  text: ": NCRs, root cause analysis, and corrective and preventive actions",
                },
                {
                  label: "Documentation and handover",
                  text: ": inspection and test plans, material traceability, mill certificates and final data books",
                },
                {
                  label: "Project delivery",
                  text: ": running quality on a project from tender and contract review through to handover",
                },
              ],
            },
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
            quoteSection,
          ],
        }}
      />
    </>
  );
}
