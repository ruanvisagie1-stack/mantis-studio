// Marks the page's surface pair (globals.css, :root:has([data-theme])).
// A hidden span rather than a prop on <main>, so the shared layout stays
// a server component that never needs to know the route.
export type PageThemeName = "home" | "about" | "web" | "product" | "visuals" | "agents" | "quality";

export function PageTheme({ name }: { name: PageThemeName }) {
  return <span hidden data-theme={name} />;
}
