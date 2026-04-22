export default function Footer() {
  return (
    <footer className="mt-16 border-t border-neutral-200 bg-neutral-100">
      <div className="mx-auto max-w-5xl px-4 py-8 md:px-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-heading text-base font-semibold text-neutral-900">
              Remédiation Différenciée IA
            </p>
            <p className="mt-1 text-sm text-neutral-600">
              Plateforme pédagogique — enseignant de mathématiques, lycée MLF / AEFE, programme BO
              2019.
            </p>
          </div>
          <p className="text-xs text-neutral-500">
            © 2026 · Projet en construction · Mentions et contact à venir.
          </p>
        </div>
      </div>
    </footer>
  );
}
