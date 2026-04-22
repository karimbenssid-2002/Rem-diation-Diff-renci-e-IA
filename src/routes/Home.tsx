import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';

export default function Home() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 md:px-6 md:py-16">
      {/* Hero */}
      <section className="grid gap-8 md:grid-cols-[1.1fr_0.9fr] md:items-center">
        <div>
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-secondary-300 bg-secondary-50 px-3 py-1 text-xs font-medium text-secondary-800">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-secondary-600" />
            Mathématiques · Lycée · BO 2019
          </p>
          <h1
            className="font-heading text-neutral-900"
            style={{
              fontSize: 'var(--text-hero)',
              lineHeight: 'var(--text-hero--line-height)',
              letterSpacing: 'var(--text-hero--letter-spacing)',
            }}
          >
            Remonte le fil de tes lacunes, <em className="italic text-primary-700">pas celui</em>{' '}
            des exercices.
          </h1>
          <p className="mt-6 max-w-prose text-lg text-neutral-700">
            Une plateforme de remédiation pilotée par une IA qui descend dans{' '}
            <span className="font-medium text-neutral-900">le graphe de tes prérequis</span> pour
            cibler précisément l'obstacle qui te bloque — puis reconstruit tes savoirs, un cran à la
            fois, jusqu'à la compétence visée.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/eleve">
              <Button size="lg" className="w-full sm:w-auto">
                Commencer un diagnostic
              </Button>
            </Link>
            <Link to="/prof">
              <Button variant="ghost" size="lg" className="w-full sm:w-auto">
                Je suis enseignant →
              </Button>
            </Link>
          </div>
        </div>

        {/* Visuel de droite — ardoise stylisée */}
        <aside aria-hidden="true" className="relative hidden md:block">
          <div className="rounded-xl border border-neutral-200 bg-white p-8 shadow-sm">
            <div className="font-mono text-xs uppercase tracking-wider text-neutral-500">
              Diagnostic en cours
            </div>
            <div className="mt-3 font-heading text-xl font-semibold text-neutral-900">
              Résoudre f(x) = k graphiquement
            </div>
            <ul className="mt-5 space-y-2 text-sm">
              <li className="flex items-center gap-2 text-primary-800">
                <span className="font-mono text-success-600">✓</span>
                Lire un antécédent sur une courbe
              </li>
              <li className="flex items-center gap-2 text-primary-800">
                <span className="font-mono text-success-600">✓</span>
                Notion d'intervalle
              </li>
              <li className="flex items-center gap-2 text-secondary-800">
                <span className="font-mono text-secondary-700">?</span>
                Direction de lecture f(x) = k
              </li>
              <li className="flex items-center gap-2 text-neutral-500">
                <span className="font-mono">·</span>
                Repère orthogonal (à diagnostiquer)
              </li>
            </ul>
            <p className="mt-5 border-t border-neutral-200 pt-4 text-xs italic text-neutral-600">
              L'agent a repéré une confusion abscisse/ordonnée. Descente au prérequis
              <span className="font-medium text-neutral-800"> P1 — Lire une courbe</span>.
            </p>
          </div>
        </aside>
      </section>

      {/* Principes clés */}
      <section className="mt-20 grid gap-6 md:grid-cols-3" aria-labelledby="principes-title">
        <h2 id="principes-title" className="sr-only">
          Principes de la plateforme
        </h2>

        <article className="rounded-lg border border-neutral-200 bg-white p-6">
          <div className="font-mono text-xs font-semibold uppercase tracking-wider text-primary-700">
            01 · Diagnostic
          </div>
          <h3 className="mt-3 font-heading text-xl font-semibold">
            On descend dans tes prérequis.
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-neutral-700">
            Chaque mauvaise réponse est étiquetée par l'obstacle qu'elle révèle. L'IA décide si on
            descend d'un cran, de deux, ou si on insiste sur place.
          </p>
        </article>

        <article className="rounded-lg border border-neutral-200 bg-white p-6">
          <div className="font-mono text-xs font-semibold uppercase tracking-wider text-secondary-700">
            02 · Reconstruction
          </div>
          <h3 className="mt-3 font-heading text-xl font-semibold">On remonte, nœud par nœud.</h3>
          <p className="mt-2 text-sm leading-relaxed text-neutral-700">
            Une fois le prérequis solide, on remonte. Le cours et les exercices sont reformulés par
            l'IA selon ton profil de raisonnement — pas les mêmes que ton voisin.
          </p>
        </article>

        <article className="rounded-lg border border-neutral-200 bg-white p-6">
          <div className="font-mono text-xs font-semibold uppercase tracking-wider text-primary-700">
            03 · Cadre
          </div>
          <h3 className="mt-3 font-heading text-xl font-semibold">
            Programme BO 2019, rien de plus.
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-neutral-700">
            Pas de méthode hors-programme, pas de gamification artificielle. Un tuteur rigoureux qui
            nomme les obstacles au lieu de seulement corriger.
          </p>
        </article>
      </section>
    </div>
  );
}
