import { positioningTags, toolGroups, workflowSteps, type Tool } from "@/lib/content";

// The four screens shown on the toolkit lightbox's face (toolkit-lightbox.tsx).
// Everything here is laid out in the face's own design space, a flat
// FACE_WIDTH x FACE_HEIGHT box that the lightbox then bends onto the photo,
// so sizes are in design px (about half size on screen on desktop, a third
// on phones: nothing smaller than ~28 design px). Dark ink, like print on
// the backlit fabric.

export const FACE_WIDTH = 1000;
export const FACE_HEIGHT = 1170;

export const SCREENS = ["Toolkit & Roles", "Tools", "Workflow", "Roles"] as const;

const MONO = "font-sans text-sm tracking-[-0.01em]";
const TITLE = "font-sans font-semibold leading-[0.92] tracking-[-0.04em]";

const toolByName = new Map(toolGroups.flatMap((g) => g.tools).map((t) => [t.name, t]));
// Workflow names that are a product of a listed tool share its mark.
const ALIASES: Record<string, string> = { "Claude Code": "Claude" };

/** A tool's one-colour mark, painted in the ink colour through a CSS mask,
 *  or a typographic monogram for tools without a mark. */
function ToolMark({ tool, size }: { tool: Tool; size: number }) {
  if (tool.icon) {
    const mask = `url(${tool.icon}) center / contain no-repeat`;
    return (
      <span
        aria-hidden
        className="block shrink-0 bg-current"
        style={{ width: size, height: size, mask, WebkitMask: mask }}
      />
    );
  }
  return (
    <span
      aria-hidden
      className="flex shrink-0 items-center justify-center rounded-[18%] border-current font-mono"
      style={{ width: size, height: size, borderWidth: size * 0.06, fontSize: size * 0.36 }}
    >
      {tool.monogram}
    </span>
  );
}

function Intro() {
  return (
    <div className="flex flex-1 flex-col justify-center gap-12">
      {/* Not a heading: the section's h2 "Toolkit & Roles" (about/page.tsx)
          already names it, so this is the screen's display lettering. */}
      <p className={`${TITLE} text-[150px]`}>
        Toolkit
        <br />
        &amp; Roles
      </p>
      <p className="max-w-[760px] font-sans text-[40px] leading-[1.2]">
        The tools, the workflow and the roles behind the work, one screen at a time.
      </p>
    </div>
  );
}

function Tools() {
  return (
    <>
      <h3 className={`${TITLE} text-[120px]`}>Tools</h3>
      {/* Columns hug their widest row and spread edge to edge: equal thirds
          pushed "Nano Banana" past the board's right padding (2026-11-28). */}
      <div className="mt-16 grid grid-cols-[repeat(3,max-content)] justify-between gap-x-8">
        {toolGroups.map((group) => (
          <div key={group.label} className="flex flex-col gap-12">
            <p className={`${MONO} text-[28px] opacity-60`}>{group.label}</p>
            {/* Fixed row height (the mark's size) so the three columns'
                rows always line up across the grid. */}
            {group.tools.map((tool) => (
              <div key={tool.name} className="flex h-[68px] items-center gap-5">
                <ToolMark tool={tool} size={68} />
                <span className="whitespace-nowrap font-sans text-[36px] font-medium leading-none">{tool.name}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </>
  );
}

function Workflow() {
  return (
    <>
      <h3 className={`${TITLE} text-[120px]`}>Workflow</h3>
      <ol className="mt-8 flex flex-col">
        {workflowSteps.map((step, i) => (
          <li
            key={step.stage}
            className="grid grid-cols-[80px_1fr_auto] items-center gap-6 border-t-[3px] border-near-black/15 py-4"
          >
            <span className={`${MONO} text-[30px] opacity-60`}>0{i + 1}</span>
            <div className="flex flex-col gap-1">
              <span className="font-sans text-[44px] font-semibold leading-tight tracking-[-0.02em]">{step.stage}</span>
              <span className="font-sans text-[30px] leading-snug opacity-75">{step.line}</span>
            </div>
            <span className="flex items-center gap-3">
              {step.tools.map((name) => {
                const tool = toolByName.get(ALIASES[name] ?? name);
                return tool ? (
                  <span key={name} title={name}>
                    <ToolMark tool={tool} size={36} />
                    <span className="sr-only">{name}</span>
                  </span>
                ) : (
                  <span key={name} className={`${MONO} text-[24px] opacity-70`}>
                    {name}
                  </span>
                );
              })}
            </span>
          </li>
        ))}
      </ol>
    </>
  );
}

// The roles, named to match the section title "Toolkit & Roles" (was
// "Positioning"; the home page's role lightbox moved here, 2026-11-29).
function Roles() {
  return (
    <>
      <h3 className={`${TITLE} text-[120px]`}>Roles</h3>
      <ul className="mt-12 flex flex-col gap-4">
        {positioningTags.map((role, i) => (
          <li key={role} className="flex items-baseline gap-6">
            <span className={`${MONO} w-[60px] text-[26px] opacity-60`}>0{i + 1}</span>
            <span className="font-sans text-[58px] font-semibold leading-[1.1] tracking-[-0.03em]">{role}</span>
          </li>
        ))}
      </ul>
    </>
  );
}

const BODIES = [Intro, Tools, Workflow, Roles];

/** One screen, filling the face: header row, the screen's body, and a
 *  footer with the next-screen hint and the studio logo. */
export function ToolkitScreen({ index }: { index: number }) {
  const Body = BODIES[index];
  const next = SCREENS[(index + 1) % SCREENS.length];
  const last = SCREENS.length - 1;
  return (
    <div className="flex h-full flex-col px-[76px] pb-[64px] pt-[72px]">
      <div className={`${MONO} flex justify-between text-[28px]`}>
        <span>Mantis Studio</span>
        <span>{index === 0 ? "Who we are" : `0${index} / 0${last}`}</span>
      </div>
      <div className="mt-14 flex flex-1 flex-col">
        <Body />
      </div>
      <div className="flex items-end justify-between">
        <span className={`${MONO} text-[28px]`}>
          {index === 0 ? "Click the screen" : index === last ? "Back to the start" : `Next: ${next}`}{" "}
          <span className="inline-block transition-transform duration-300 group-hover:translate-x-3">&rarr;</span>
        </span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/mantis-studio.svg" alt="" width={81} height={120} className="block h-[120px] w-auto" />
      </div>
    </div>
  );
}
