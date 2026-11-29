import { Reveal } from "@/components/reveal";

export type ProjectLogo = { src: string; width: number; height: number };

export type Project = {
  name: string;
  client: string;
  /** What the work was, one short line. */
  summary: string;
  /** The client's mark: a single-colour transparent PNG, drawn as a mask in
   *  the card's ink, at its display size in px. */
  logo: ProjectLogo;
};

// A project as a white card on the black section, in the "Also Available"
// field card layout (field-card.tsx) and the Services contact card's white
// (contact-card.tsx): the index at the top, the client's mark centred where
// the field graphic sits, and the project name over its summary at the foot.
export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { logo } = project;
  return (
    <li className="list-none">
      {/* Cards land one after another, 60ms apart (UI/UX audit, 2026-11-29). */}
      <Reveal
        delay={(index - 1) * 0.06}
        className="group relative flex aspect-[5/4] h-full sm:aspect-[4/5] flex-col rounded-[20px] bg-box p-6 text-foreground"
      >
      <span className="flex justify-between font-sans text-sm tracking-[-0.01em] text-black-700">
        <span>P &mdash; {index}</span>
        <span>{project.client}</span>
      </span>

      <div className="flex flex-1 items-center justify-center py-6">
        <span
          role="img"
          aria-label={project.client}
          className="block bg-current transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] [mask-position:center] [mask-repeat:no-repeat] [mask-size:contain] group-hover:scale-105 motion-reduce:transition-none"
          style={{ width: logo.width, height: logo.height, maskImage: `url(${logo.src})` }}
        />
      </div>

      <div>
        <h3 className="flex items-center gap-2 font-sans text-sm tracking-[-0.01em] text-black-700">
          <span aria-hidden className="size-1 shrink-0 bg-brand" />
          {project.name}
        </h3>
        {/* Two lines reserved so every card's foot lines up. */}
        <p className="mt-2 min-h-[2lh] font-sans text-sm leading-snug text-black-700">{project.summary}</p>
      </div>
      </Reveal>
    </li>
  );
}
