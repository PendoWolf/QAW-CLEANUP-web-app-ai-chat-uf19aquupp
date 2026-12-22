// The build ID that `pendo build create` writes to src/pendo-build.js before each production
// build (see the "build" script). The file is generated and not committed, so it is read through
// an eager glob: the ID is bundled into the entry chunk when the file exists, and is left out
// (for example under `npm run dev` on a fresh checkout) when it doesn't.
const generated = import.meta.glob<{ buildId: string }>("./pendo-build.js", { eager: true });
const buildId = generated["./pendo-build.js"]?.buildId;

/** Starts Pendo once, at app entry, with an anonymous visitor. Sign-in identifies the user later. */
export function initializePendo(): void {
  pendo.initialize({
    visitor: { id: "" },
    ...(buildId ? { buildId } : {}),
  });
}
