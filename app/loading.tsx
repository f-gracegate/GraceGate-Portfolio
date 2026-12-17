// Shown while the home page's data (portfolio + site content) is being fetched.
export default function Loading() {
  return (
    <main className="relative grid min-h-[100svh] place-items-center overflow-hidden" aria-label="Loading" aria-busy="true">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_55%_at_50%_0%,rgba(116,20,224,0.18),transparent_60%)]"
      />
      <div
        className="h-9 w-9 animate-spin rounded-full border-2 border-contrast/15 border-t-brand-400"
        role="status"
      >
        <span className="sr-only">Loading…</span>
      </div>
    </main>
  );
}
