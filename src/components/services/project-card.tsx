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
    <li className="group relative flex aspect-[5/4] list-none sm:aspect-[4/5] flex-col rounded-2xl bg-white p-6 text-foreground">
      <span className="flex justify-between font-mono text-xs uppercase tracking-[0.2em] text-foreground/60">
        <span>P &mdash; {index}</span>
        <span>{project.client}</span>
      </span>

      <div className="flex flex-1 items-center justify-center py-6">
        <span
          role="img"
          aria-label={project.client}
          className="block bg-current transition-transform duration-500 ease-out [mask-position:center] [mask-repeat:no-repeat] [mask-size:contain] group-hover:scale-105 motion-reduce:transition-none"
          style={{ width: logo.width, height: logo.height, maskImage: `url(${logo.src})` }}
        />
      </div>

      <div>
        <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-foreground/80">
          <span aria-hidden className="size-1 shrink-0 bg-brand" />
          {project.name}
        </h3>
        {/* Two lines reserved so every card's foot lines up. */}
        <p className="mt-2 min-h-[2lh] font-sans text-sm leading-snug text-foreground/70">{project.summary}</p>
      </div>
    </li>
  );
}
