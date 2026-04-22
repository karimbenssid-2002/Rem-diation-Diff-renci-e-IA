# Livrable 1 — Setup Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Livrer un scaffold Vite + React + TS + Tailwind v4 + Supabase + Edge Function agent-ping démontrant le flux bout-en-bout (client → Edge Function → Anthropic → DB → UI), déployé sur Vercel avec CI GitHub verte.

**Architecture:** Monorepo simple (pas de packages). Frontend dans `src/` (React + Vite), Edge Functions dans `supabase/functions/` (Deno). Stricte séparation : le SDK Anthropic n'existe que côté Deno, jamais bundlé client. Agent IA intégré dès le jour 1 via une route `/debug/agent` et une fonction `agent-ping`, pour valider la chaîne complète avant toute logique pédagogique.

**Tech Stack:** Vite 5, React 18, TypeScript strict, Tailwind v4, Zustand, TanStack Query v5, React Router v6, KaTeX, Supabase JS, Supabase CLI (dev local Docker), Anthropic SDK (Deno), zod, Vitest + RTL, ESLint + Prettier + Husky, pnpm, GitHub Actions, Vercel.

**Spec de référence :** `docs/superpowers/specs/2026-04-21-livrable-1-setup-design.md`

---

## File Structure

Fichiers créés/modifiés pendant ce livrable, avec leur responsabilité unique :

**Racine du projet**
- `package.json` — dépendances npm, scripts (dev, build, test, lint, typecheck)
- `pnpm-lock.yaml` — lockfile déterministe (auto-généré)
- `tsconfig.json` — config TS stricte pour `src/`
- `tsconfig.node.json` — config TS pour fichiers Node (vite.config.ts)
- `vite.config.ts` — config Vite + plugins (React, Tailwind v4)
- `index.html` — entrée Vite
- `.gitignore` — exclusions git
- `.env.example` — template des env vars (commité, sans secrets)
- `.eslintrc.cjs` — règles ESLint
- `.prettierrc` — config Prettier
- `postcss.config.js` — chaîne PostCSS (Tailwind)
- `README.md` — instructions setup local
- `.husky/pre-commit` — hook pre-commit (typecheck + lint-staged)
- `.lintstagedrc.json` — config lint-staged

**Source frontend (`src/`)**
- `src/main.tsx` — entrypoint React, monte `<App />`
- `src/App.tsx` — `<RouterProvider />` + providers globaux (QueryClient)
- `src/index.css` — Tailwind v4 `@import` + `@theme` (tokens design)
- `src/lib/env.ts` — validation zod des env vars client, crash explicite si manquant
- `src/lib/supabase.ts` — singleton `supabaseClient`
- `src/lib/queryClient.ts` — config TanStack Query (retry, staleTime)
- `src/components/layout/AppShell.tsx` — layout global (header + main + footer)
- `src/components/layout/Header.tsx` — en-tête navigation
- `src/components/layout/Footer.tsx` — pied de page
- `src/components/ui/Button.tsx` — primitive bouton (variants)
- `src/components/ui/Card.tsx` — primitive carte
- `src/components/ui/Input.tsx` — primitive input
- `src/components/ui/TextArea.tsx` — primitive textarea
- `src/routes/Home.tsx` — landing page "/" avec hero
- `src/routes/Eleve.tsx` — placeholder `/eleve`
- `src/routes/Prof.tsx` — placeholder `/prof`
- `src/routes/DebugAgent.tsx` — utilitaire `/debug/agent` (DEV uniquement)
- `src/features/agent/types.ts` — schémas zod partagés (request/response agent-ping)
- `src/features/agent/useAgentPing.ts` — hook TanStack Query (mutation + history)

**Tests (`src/test/` et colocalisés)**
- `src/test/setup.ts` — config Vitest + `@testing-library/jest-dom`
- `src/lib/env.test.ts` — tests validation env
- `src/features/agent/useAgentPing.test.tsx` — tests hook avec mock fetch
- `src/components/ui/Button.test.tsx` — smoke test rendering primitive

**Supabase (`supabase/`)**
- `supabase/config.toml` — généré par `supabase init` (édité pour project_id)
- `supabase/migrations/20260422000000_agent_calls.sql` — création table `agent_calls`
- `supabase/functions/agent-ping/index.ts` — Edge Function Deno
- `supabase/functions/agent-ping/deno.json` — config Deno (imports)

**CI/CD (`.github/`)**
- `.github/workflows/ci.yml` — pipeline typecheck + lint + test + build

**Docs existants**
- `CLAUDE.md` — source de vérité projet (existe déjà, non modifié)
- `docs/superpowers/specs/2026-04-21-livrable-1-setup-design.md` — spec (existe déjà)

---

## Task 1 : Initialisation du repo git

**Files:**
- Create: `.gitignore`
- Commit: `CLAUDE.md`, `docs/superpowers/specs/2026-04-21-livrable-1-setup-design.md`, `.gitignore`

- [ ] **Step 1.1: Créer `.gitignore`**

Créer le fichier `.gitignore` à la racine :

```
# Node
node_modules/
.pnpm-store/

# Build
dist/
.vite/

# Env
.env
.env.local
.env.*.local

# Editor
.vscode/
.idea/
*.swp
.DS_Store
Thumbs.db

# Tests
coverage/

# Supabase
supabase/.branches/
supabase/.temp/

# Logs
*.log
npm-debug.log*
pnpm-debug.log*

# Misc
*.tsbuildinfo
```

- [ ] **Step 1.2: Initialiser le repo et faire le commit initial**

```bash
git init
git branch -M main
git add CLAUDE.md docs/ .gitignore
git commit -m "chore: initial commit avec CLAUDE.md et spec du Livrable 1"
```

- [ ] **Step 1.3: Ajouter le remote GitHub et pousser**

```bash
git remote add origin https://github.com/karimbenssid-2002/Rem-diation-Diff-renci-e-IA.git
git push -u origin main
```

Expected: branche `main` visible sur GitHub avec CLAUDE.md + le dossier docs/.

- [ ] **Step 1.4: Créer la branche de travail**

```bash
git checkout -b livrable-1-setup
```

Toutes les étapes suivantes commitent sur cette branche.

---

## Task 2 : Scaffold Vite + React + TypeScript

**Files:**
- Create: `package.json`, `tsconfig.json`, `tsconfig.node.json`, `vite.config.ts`, `index.html`
- Create: `src/main.tsx`, `src/App.tsx`, `src/index.css`

- [ ] **Step 2.1: Créer `package.json`**

```json
{
  "name": "remediation-differenciee-ia",
  "private": true,
  "version": "0.1.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview",
    "typecheck": "tsc -b --noEmit",
    "lint": "eslint src --ext .ts,.tsx --max-warnings 0",
    "format": "prettier --write \"src/**/*.{ts,tsx,css}\"",
    "test": "vitest run",
    "test:watch": "vitest",
    "prepare": "husky"
  },
  "dependencies": {
    "@supabase/supabase-js": "^2.45.0",
    "@tanstack/react-query": "^5.59.0",
    "@tanstack/react-query-devtools": "^5.59.0",
    "katex": "^0.16.11",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "react-router-dom": "^6.26.0",
    "zod": "^3.23.0",
    "zustand": "^5.0.0"
  },
  "devDependencies": {
    "@tailwindcss/postcss": "^4.0.0",
    "@tailwindcss/typography": "^0.5.15",
    "@testing-library/jest-dom": "^6.5.0",
    "@testing-library/react": "^16.0.1",
    "@testing-library/user-event": "^14.5.2",
    "@types/react": "^18.3.11",
    "@types/react-dom": "^18.3.0",
    "@typescript-eslint/eslint-plugin": "^8.8.0",
    "@typescript-eslint/parser": "^8.8.0",
    "@vitejs/plugin-react": "^4.3.2",
    "eslint": "^8.57.0",
    "eslint-plugin-react-hooks": "^4.6.2",
    "eslint-plugin-react-refresh": "^0.4.12",
    "husky": "^9.1.6",
    "jsdom": "^25.0.1",
    "lint-staged": "^15.2.10",
    "prettier": "^3.3.3",
    "tailwindcss": "^4.0.0",
    "typescript": "^5.6.0",
    "vite": "^5.4.8",
    "vitest": "^2.1.1"
  },
  "engines": {
    "node": ">=20",
    "pnpm": ">=9"
  }
}
```

- [ ] **Step 2.2: Installer les dépendances**

```bash
pnpm install
```

Expected: `pnpm-lock.yaml` généré, `node_modules/` peuplé, pas d'erreur.

- [ ] **Step 2.3: Créer `tsconfig.json` (config stricte pour `src/`)**

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "moduleDetection": "force",
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitOverride": true,
    "types": ["vitest/globals", "@testing-library/jest-dom"]
  },
  "include": ["src"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

- [ ] **Step 2.4: Créer `tsconfig.node.json`**

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["ES2023"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowSyntheticDefaultImports": true,
    "strict": true,
    "noEmit": true,
    "composite": true
  },
  "include": ["vite.config.ts"]
}
```

- [ ] **Step 2.5: Créer `vite.config.ts`**

```typescript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    css: false,
  },
});
```

- [ ] **Step 2.6: Créer `index.html`**

```html
<!doctype html>
<html lang="fr">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
    <meta name="theme-color" content="#0f172a" />
    <title>Remédiation Différenciée IA</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

- [ ] **Step 2.7: Créer `src/main.tsx`**

```typescript
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('#root introuvable dans index.html');
}

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
```

- [ ] **Step 2.8: Créer `src/App.tsx` (minimal, enrichi dans les tâches suivantes)**

```typescript
export default function App() {
  return <div>App — en cours de setup</div>;
}
```

- [ ] **Step 2.9: Créer `src/index.css` (minimal, enrichi en Task 5)**

```css
/* Sera remplacé par Tailwind v4 en Task 5 */
:root {
  font-family: system-ui, sans-serif;
}
body {
  margin: 0;
}
```

- [ ] **Step 2.10: Vérifier que l'app démarre**

```bash
pnpm dev
```

Expected: serveur sur `http://localhost:5173`, page blanche avec "App — en cours de setup". Ctrl+C pour arrêter.

- [ ] **Step 2.11: Vérifier la build**

```bash
pnpm build
```

Expected: `dist/` créé, pas d'erreur TS.

- [ ] **Step 2.12: Commit**

```bash
git add package.json pnpm-lock.yaml tsconfig.json tsconfig.node.json vite.config.ts index.html src/
git commit -m "chore: scaffold Vite + React + TS strict"
```

---

## Task 3 : ESLint + Prettier + Husky

**Files:**
- Create: `.eslintrc.cjs`, `.prettierrc`, `.lintstagedrc.json`, `.husky/pre-commit`

- [ ] **Step 3.1: Créer `.eslintrc.cjs`**

```javascript
module.exports = {
  root: true,
  env: { browser: true, es2022: true, node: true },
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:react-hooks/recommended',
  ],
  ignorePatterns: ['dist', '.eslintrc.cjs', 'node_modules', 'supabase/functions'],
  parser: '@typescript-eslint/parser',
  plugins: ['react-refresh'],
  rules: {
    'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
    '@typescript-eslint/no-explicit-any': 'error',
    '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
    'no-console': ['warn', { allow: ['warn', 'error'] }],
  },
};
```

- [ ] **Step 3.2: Créer `.prettierrc`**

```json
{
  "semi": true,
  "singleQuote": true,
  "trailingComma": "all",
  "printWidth": 100,
  "tabWidth": 2,
  "arrowParens": "always"
}
```

- [ ] **Step 3.3: Créer `.lintstagedrc.json`**

```json
{
  "src/**/*.{ts,tsx}": ["eslint --max-warnings 0 --fix", "prettier --write"],
  "src/**/*.css": ["prettier --write"]
}
```

- [ ] **Step 3.4: Initialiser Husky**

```bash
pnpm exec husky init
```

Expected: dossier `.husky/` créé avec `pre-commit` template.

- [ ] **Step 3.5: Écrire le hook `pre-commit`**

Remplacer le contenu de `.husky/pre-commit` par :

```bash
pnpm typecheck && pnpm exec lint-staged
```

- [ ] **Step 3.6: Vérifier le lint sur le code existant**

```bash
pnpm lint
```

Expected: zéro erreur, zéro warning.

- [ ] **Step 3.7: Commit**

```bash
git add .eslintrc.cjs .prettierrc .lintstagedrc.json .husky/ package.json
git commit -m "chore: configurer ESLint + Prettier + Husky pre-commit"
```

---

## Task 4 : Vitest + React Testing Library

**Files:**
- Create: `src/test/setup.ts`
- Create: `src/App.test.tsx` (smoke test)

- [ ] **Step 4.1: Créer `src/test/setup.ts`**

```typescript
import '@testing-library/jest-dom/vitest';
import { afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';

afterEach(() => {
  cleanup();
});
```

- [ ] **Step 4.2: Écrire un smoke test pour `App`**

Créer `src/App.test.tsx` :

```typescript
import { render, screen } from '@testing-library/react';
import App from './App';

describe('App', () => {
  it('rend sans crasher', () => {
    render(<App />);
    expect(screen.getByText(/App/i)).toBeInTheDocument();
  });
});
```

- [ ] **Step 4.3: Lancer les tests**

```bash
pnpm test
```

Expected: 1 test passe (`App rend sans crasher`).

- [ ] **Step 4.4: Commit**

```bash
git add src/test/ src/App.test.tsx
git commit -m "chore: configurer Vitest + React Testing Library avec smoke test"
```

---

## Task 5 : Tailwind v4 + charte visuelle (frontend-design)

**Files:**
- Create: `postcss.config.js`
- Modify: `src/index.css`, `vite.config.ts`

- [ ] **Step 5.1: Créer `postcss.config.js`**

```javascript
export default {
  plugins: {
    '@tailwindcss/postcss': {},
  },
};
```

- [ ] **Step 5.2: Invoquer le skill `frontend-design:frontend-design` pour produire la charte visuelle**

Brief à passer au skill :
> "Crée la charte visuelle pour une plateforme web de remédiation mathématiques destinée aux élèves de lycée (14-18 ans, France/Maroc). Public cible : adolescents qui consulteront majoritairement sur smartphone. Ton : sérieux mais accessible, rassurant sans être infantilisant, pas de gamification explicite. Identité à éviter : SaaS corporate bleu/violet générique, EdTech pastel enfantin, card-flottante-dégradés-partout. Identité à viser : typographique, contrastée, précision mathématique (grilles nettes, rigueur), mais chaleureuse dans les micro-interactions. Livrer : (1) palette (primaire, secondaire, neutres, sémantiques success/warning/error) avec contrastes WCAG AA validés, (2) paire typographique (heading + body), (3) échelle d'espacement, (4) rayon de border, (5) système d'ombres minimal, (6) tokens Tailwind v4 à déclarer en `@theme` dans `src/index.css`. Fournir le fichier `src/index.css` complet."

Le skill renverra le contenu de `src/index.css` à utiliser. Remplacer le fichier existant.

- [ ] **Step 5.3: Vérifier que le build Tailwind fonctionne**

```bash
pnpm build
```

Expected: `dist/assets/*.css` contient les styles Tailwind générés. Pas d'erreur.

- [ ] **Step 5.4: Vérifier en dev que les classes fonctionnent**

Modifier temporairement `src/App.tsx` :

```typescript
export default function App() {
  return (
    <div className="bg-primary-500 text-white p-8 text-2xl font-heading">
      Charte visuelle OK
    </div>
  );
}
```

```bash
pnpm dev
```

Expected: la div apparaît stylée selon la palette. Remettre `src/App.tsx` au contenu minimal précédent après vérification.

- [ ] **Step 5.5: Mettre à jour le smoke test si nécessaire**

Si le contenu texte de `App.tsx` a changé, ajuster `src/App.test.tsx`. Relancer `pnpm test` — tout doit passer.

- [ ] **Step 5.6: Commit**

```bash
git add postcss.config.js src/index.css src/App.tsx src/App.test.tsx
git commit -m "feat(design): intégrer Tailwind v4 + charte visuelle (via frontend-design)"
```

---

## Task 6 : Validation des variables d'environnement

**Files:**
- Create: `src/lib/env.ts`, `src/lib/env.test.ts`
- Create: `.env.example`

- [ ] **Step 6.1: Écrire le test d'abord (TDD)**

Créer `src/lib/env.test.ts` :

```typescript
import { describe, it, expect, vi, beforeEach } from 'vitest';

describe('env', () => {
  beforeEach(() => {
    vi.resetModules();
  });

  it('valide des env vars correctes', async () => {
    vi.stubEnv('VITE_SUPABASE_URL', 'https://abc.supabase.co');
    vi.stubEnv('VITE_SUPABASE_ANON_KEY', 'eyJhbGciOi.valid.token');
    const { env } = await import('./env');
    expect(env.VITE_SUPABASE_URL).toBe('https://abc.supabase.co');
    expect(env.VITE_SUPABASE_ANON_KEY).toBe('eyJhbGciOi.valid.token');
    vi.unstubAllEnvs();
  });

  it('crashe explicitement si VITE_SUPABASE_URL manque', async () => {
    vi.stubEnv('VITE_SUPABASE_URL', '');
    vi.stubEnv('VITE_SUPABASE_ANON_KEY', 'eyJhbGciOi.valid.token');
    await expect(import('./env')).rejects.toThrow(/VITE_SUPABASE_URL/);
    vi.unstubAllEnvs();
  });

  it('crashe si VITE_SUPABASE_URL n est pas une URL', async () => {
    vi.stubEnv('VITE_SUPABASE_URL', 'pas-une-url');
    vi.stubEnv('VITE_SUPABASE_ANON_KEY', 'eyJhbGciOi.valid.token');
    await expect(import('./env')).rejects.toThrow();
    vi.unstubAllEnvs();
  });
});
```

- [ ] **Step 6.2: Lancer le test pour voir qu'il échoue**

```bash
pnpm test src/lib/env.test.ts
```

Expected: FAIL (fichier `env.ts` n'existe pas encore).

- [ ] **Step 6.3: Créer `src/lib/env.ts`**

```typescript
import { z } from 'zod';

const envSchema = z.object({
  VITE_SUPABASE_URL: z.string().url('VITE_SUPABASE_URL doit être une URL valide'),
  VITE_SUPABASE_ANON_KEY: z.string().min(20, 'VITE_SUPABASE_ANON_KEY doit être non vide'),
});

const parsed = envSchema.safeParse(import.meta.env);

if (!parsed.success) {
  const issues = parsed.error.issues.map((i) => `- ${i.path.join('.')}: ${i.message}`).join('\n');
  throw new Error(`Variables d'environnement invalides :\n${issues}`);
}

export const env = parsed.data;
```

- [ ] **Step 6.4: Lancer le test**

```bash
pnpm test src/lib/env.test.ts
```

Expected: 3 tests passent.

- [ ] **Step 6.5: Créer `.env.example`**

```
# Supabase (projet chxtyxjbwiohesquqflq)
VITE_SUPABASE_URL=https://chxtyxjbwiohesquqflq.supabase.co
VITE_SUPABASE_ANON_KEY=

# Pour dev local avec Supabase CLI, utiliser les valeurs affichées par `supabase start` :
# VITE_SUPABASE_URL=http://127.0.0.1:54321
# VITE_SUPABASE_ANON_KEY=<clé anon locale>
```

- [ ] **Step 6.6: Créer `.env.local` pour dev (non commité)**

Copier `.env.example` vers `.env.local` et renseigner la clé anon depuis le dashboard Supabase (Settings > API).

- [ ] **Step 6.7: Commit**

```bash
git add src/lib/env.ts src/lib/env.test.ts .env.example
git commit -m "feat(env): validation zod des variables d'environnement client"
```

---

## Task 7 : Client Supabase et TanStack Query

**Files:**
- Create: `src/lib/supabase.ts`, `src/lib/queryClient.ts`
- Modify: `src/App.tsx`

- [ ] **Step 7.1: Créer `src/lib/supabase.ts`**

```typescript
import { createClient } from '@supabase/supabase-js';
import { env } from './env';

export const supabase = createClient(env.VITE_SUPABASE_URL, env.VITE_SUPABASE_ANON_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
});
```

- [ ] **Step 7.2: Créer `src/lib/queryClient.ts`**

```typescript
import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      staleTime: 30_000,
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: 0,
    },
  },
});
```

- [ ] **Step 7.3: Monter le `QueryClientProvider` dans `App.tsx`**

Remplacer `src/App.tsx` :

```typescript
import { QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { queryClient } from './lib/queryClient';

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div>App — Providers configurés</div>
      {import.meta.env.DEV && <ReactQueryDevtools initialIsOpen={false} />}
    </QueryClientProvider>
  );
}
```

- [ ] **Step 7.4: Ajuster le test `App.test.tsx`**

```typescript
import { render, screen } from '@testing-library/react';
import App from './App';

describe('App', () => {
  it('monte les providers sans crasher', () => {
    render(<App />);
    expect(screen.getByText(/Providers configurés/i)).toBeInTheDocument();
  });
});
```

- [ ] **Step 7.5: Vérifier**

```bash
pnpm test && pnpm typecheck
```

Expected: tout passe.

- [ ] **Step 7.6: Commit**

```bash
git add src/lib/supabase.ts src/lib/queryClient.ts src/App.tsx src/App.test.tsx
git commit -m "feat(data): configurer client Supabase et TanStack Query"
```

---

## Task 8 : Routing + pages squelettes

**Files:**
- Create: `src/routes/Home.tsx`, `src/routes/Eleve.tsx`, `src/routes/Prof.tsx`
- Modify: `src/App.tsx`

- [ ] **Step 8.1: Créer `src/routes/Home.tsx` (version minimale, enrichie en Task 10)**

```typescript
export default function Home() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold">Remédiation Différenciée IA</h1>
      <p className="mt-2">Page d'accueil — en cours de construction.</p>
    </div>
  );
}
```

- [ ] **Step 8.2: Créer `src/routes/Eleve.tsx`**

```typescript
export default function Eleve() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold">Espace élève</h1>
      <p className="mt-2">À venir : diagnostic et parcours de remédiation.</p>
    </div>
  );
}
```

- [ ] **Step 8.3: Créer `src/routes/Prof.tsx`**

```typescript
export default function Prof() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold">Espace prof</h1>
      <p className="mt-2">À venir : suivi des parcours élèves, édition des prompts agents.</p>
    </div>
  );
}
```

- [ ] **Step 8.4: Configurer le routeur dans `src/App.tsx`**

```typescript
import { QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { queryClient } from './lib/queryClient';
import Home from './routes/Home';
import Eleve from './routes/Eleve';
import Prof from './routes/Prof';

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/eleve" element={<Eleve />} />
          <Route path="/prof" element={<Prof />} />
          {import.meta.env.DEV && <Route path="/debug/agent" element={<DebugPlaceholder />} />}
        </Routes>
      </BrowserRouter>
      {import.meta.env.DEV && <ReactQueryDevtools initialIsOpen={false} />}
    </QueryClientProvider>
  );
}

function DebugPlaceholder() {
  return <div className="p-8">Debug agent — à implémenter en Task 15.</div>;
}
```

- [ ] **Step 8.5: Ajuster `src/App.test.tsx`**

```typescript
import { render, screen } from '@testing-library/react';
import App from './App';

describe('App', () => {
  it('rend la page Home par défaut', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /Remédiation Différenciée IA/i })).toBeInTheDocument();
  });
});
```

- [ ] **Step 8.6: Vérifier**

```bash
pnpm test && pnpm dev
```

Expected: test passe. En dev, `/`, `/eleve`, `/prof`, `/debug/agent` fonctionnent. Ctrl+C.

- [ ] **Step 8.7: Commit**

```bash
git add src/routes/ src/App.tsx src/App.test.tsx
git commit -m "feat(routing): configurer React Router avec pages squelettes"
```

---

## Task 9 : Primitives UI (via frontend-design)

**Files:**
- Create: `src/components/ui/Button.tsx`, `src/components/ui/Card.tsx`, `src/components/ui/Input.tsx`, `src/components/ui/TextArea.tsx`
- Create: `src/components/ui/Button.test.tsx`

- [ ] **Step 9.1: Invoquer `frontend-design:frontend-design` pour les primitives**

Brief :
> "En utilisant les tokens déjà définis dans `src/index.css` (produits à l'étape précédente), crée 4 primitives React + TypeScript placées dans `src/components/ui/`. Exports nommés obligatoires : `export const Button`, `export const Card`, `export const Input`, `export const TextArea`.
>
> (1) `Button.tsx` — variants : primary, secondary, ghost, destructive ; tailles sm/md/lg ; props : `disabled`, `loading` (affiche un spinner et désactive), `children`, plus tous les props HTML standard du bouton (via `ButtonHTMLAttributes<HTMLButtonElement>`).
>
> (2) `Card.tsx` — conteneur avec padding et border-radius cohérents, prop optionnelle `elevated` (ombre légère), `children`, `className` optionnel.
>
> (3) `Input.tsx` — props : `label` (string, obligatoire), `error` (string, optionnel), `id` (optionnel, auto-généré sinon), aria-invalid si erreur, message d'erreur rendu avec aria-describedby. forwardRef vers l'input HTML.
>
> (4) `TextArea.tsx` — props : `label` (string, obligatoire), `error` (string, optionnel), `maxLength` (number, optionnel — affiche un compteur `value.length / maxLength` si fourni), auto-resize jusqu'à 8 lignes. forwardRef. Accepte tous les props HTML standard `textarea` (value, onChange, etc.).
>
> Principes : accessibilité first (aria-*, focus visible, contrastes), props typées strictement (zéro `any`), cohérence visuelle entre les 4. Fournir les 4 fichiers complets, prêts à copier."

Intégrer les 4 fichiers livrés.

- [ ] **Step 9.2: Créer un smoke test pour Button**

`src/components/ui/Button.test.tsx` :

```typescript
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button } from './Button';

describe('Button', () => {
  it('rend le children et gère onClick', async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Valider</Button>);
    await userEvent.click(screen.getByRole('button', { name: /Valider/i }));
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('ne déclenche pas onClick quand disabled', async () => {
    const onClick = vi.fn();
    render(
      <Button onClick={onClick} disabled>
        Valider
      </Button>,
    );
    await userEvent.click(screen.getByRole('button'));
    expect(onClick).not.toHaveBeenCalled();
  });
});
```

- [ ] **Step 9.3: Vérifier**

```bash
pnpm test && pnpm typecheck && pnpm lint
```

Expected: tout passe.

- [ ] **Step 9.4: Commit**

```bash
git add src/components/ui/
git commit -m "feat(ui): primitives Button/Card/Input/TextArea (via frontend-design)"
```

---

## Task 10 : AppShell + Home enrichie (via frontend-design)

**Files:**
- Create: `src/components/layout/AppShell.tsx`, `src/components/layout/Header.tsx`, `src/components/layout/Footer.tsx`
- Modify: `src/routes/Home.tsx`, `src/App.tsx`, `src/routes/Eleve.tsx`, `src/routes/Prof.tsx`

- [ ] **Step 10.1: Invoquer `frontend-design:frontend-design` pour AppShell + Home hero**

Brief :
> "Produire l'infrastructure de layout et la page d'accueil du projet Remédiation Différenciée IA. (1) `AppShell.tsx` — layout global avec Header (logo + navigation responsive : desktop = liens inline, mobile = bouton menu qui ouvre un drawer), main (container max-width, padding responsive), Footer (mentions minimales, lien contact). Utilise `<Outlet />` de React Router pour rendre la route active. (2) `Header.tsx` — liens : Accueil (/), Élève (/eleve), Prof (/prof). Marquer le lien actif. (3) `Footer.tsx` — mention enseignant MLF/AEFE, lien email placeholder, copyright 2026. (4) Enrichir `Home.tsx` — hero qui communique clairement : 'Une plateforme de remédiation où une IA remonte le graphe de tes prérequis pour combler précisément les lacunes, pas pour te réempiler des exercices génériques.' Inclure un CTA principal ('Commencer un diagnostic' → /eleve) et un CTA secondaire ('Je suis enseignant' → /prof). Trois bullets clés sous le hero (diagnostic par régression, reconstruction ascendante, personnalisation par IA). Pas de témoignages bidons, pas de sections creuses. Mobile-first réel (tester mentalement sur 375px de large). WCAG AA strict. Livrer les 4 fichiers complets."

Intégrer les 4 fichiers livrés.

- [ ] **Step 10.2: Refactoriser `App.tsx` pour utiliser `AppShell` et `<Outlet />`**

```typescript
import { QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { queryClient } from './lib/queryClient';
import AppShell from './components/layout/AppShell';
import Home from './routes/Home';
import Eleve from './routes/Eleve';
import Prof from './routes/Prof';

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route element={<AppShell />}>
            <Route path="/" element={<Home />} />
            <Route path="/eleve" element={<Eleve />} />
            <Route path="/prof" element={<Prof />} />
            {import.meta.env.DEV && <Route path="/debug/agent" element={<DebugPlaceholder />} />}
          </Route>
        </Routes>
      </BrowserRouter>
      {import.meta.env.DEV && <ReactQueryDevtools initialIsOpen={false} />}
    </QueryClientProvider>
  );
}

function DebugPlaceholder() {
  return <div>Debug agent — à implémenter en Task 15.</div>;
}
```

- [ ] **Step 10.3: Ajuster `src/App.test.tsx` si le titre a changé**

Vérifier que le test cible un texte effectivement présent sur Home (le skill aura modifié le wording du hero).

- [ ] **Step 10.4: Vérifier visuellement en dev**

```bash
pnpm dev
```

Expected : l'app affiche AppShell avec header/footer, Home a un hero. Tester responsive (devtools mobile 375px). Ctrl+C.

- [ ] **Step 10.5: Vérifier build**

```bash
pnpm typecheck && pnpm lint && pnpm test && pnpm build
```

Expected : tout passe.

- [ ] **Step 10.6: Commit**

```bash
git add src/components/layout/ src/routes/ src/App.tsx src/App.test.tsx
git commit -m "feat(layout): AppShell + hero de page d'accueil (via frontend-design)"
```

---

## Task 11 : Initialisation Supabase CLI

**Files:**
- Create: `supabase/config.toml` (auto-généré, édité)

- [ ] **Step 11.1: Vérifier prérequis**

```bash
supabase --version
docker --version
```

Expected : Supabase CLI v1.200+ installée, Docker Desktop running. Si absent, installer (Supabase CLI : https://supabase.com/docs/guides/cli, Docker Desktop : installeur Windows).

- [ ] **Step 11.2: Initialiser Supabase dans le projet**

```bash
supabase init
```

Expected : dossier `supabase/` créé avec `config.toml`. Confirmer `Y` sur les prompts VS Code si demandés.

- [ ] **Step 11.3: Lier au projet cloud**

```bash
supabase link --project-ref chxtyxjbwiohesquqflq
```

Expected : liaison OK. Il demandera le password de la DB Postgres — à récupérer dans le dashboard Supabase (Project Settings > Database > Connection string).

- [ ] **Step 11.4: Démarrer Supabase local**

```bash
supabase start
```

Expected : containers Docker lancés (Postgres, Auth, Storage, etc.). La CLI affiche les URLs et clés locales :
```
API URL: http://127.0.0.1:54321
anon key: eyJ...
```

Copier ces valeurs dans `.env.local`.

- [ ] **Step 11.5: Vérifier l'accès Studio local**

Ouvrir http://127.0.0.1:54323 dans le navigateur.
Expected : interface Supabase Studio accessible.

- [ ] **Step 11.6: Commit**

```bash
git add supabase/config.toml supabase/.gitignore
git commit -m "chore(supabase): init CLI + liaison projet cloud"
```

---

## Task 12 : Migration SQL `agent_calls`

**Files:**
- Create: `supabase/migrations/20260422000000_agent_calls.sql`

- [ ] **Step 12.1: Créer la migration**

```bash
supabase migration new agent_calls
```

Cela crée `supabase/migrations/<timestamp>_agent_calls.sql`. Renommer manuellement en `20260422000000_agent_calls.sql` pour cohérence.

- [ ] **Step 12.2: Écrire le contenu de la migration**

```sql
-- Table des logs d'appels agent (L1 : hébergera les appels agent-ping)
-- Les FKs session_id et prompt_id seront ajoutées aux Livrables 2 et 6
-- quand les tables sessions et agent_prompts existeront.

create table agent_calls (
  id uuid primary key default gen_random_uuid(),
  session_id uuid,
  role text not null,
  prompt_id uuid,
  input_hash text not null,
  input_jsonb jsonb,
  output_jsonb jsonb,
  tokens_in int,
  tokens_out int,
  latency_ms int,
  cost_usd numeric,
  status text,
  created_at timestamptz not null default now()
);

create index agent_calls_created_at_idx on agent_calls (created_at desc);
create index agent_calls_role_idx on agent_calls (role);

-- RLS : lecture libre pour l'UI debug, écriture réservée au service_role
-- (les Edge Functions utilisent le service_role, pas la clé anon pour inserts)
alter table agent_calls enable row level security;

create policy "Lecture publique des agent_calls (debug)"
  on agent_calls for select
  using (true);

-- Aucune policy INSERT : seul le service_role (bypass RLS) peut insérer.
-- C'est la Edge Function qui insère avec le service_role.
```

- [ ] **Step 12.3: Appliquer la migration en local**

```bash
supabase db reset
```

Expected : DB locale réinitialisée, migration appliquée. Vérifier dans Studio local que la table `agent_calls` existe avec les colonnes attendues.

- [ ] **Step 12.4: Commit**

```bash
git add supabase/migrations/
git commit -m "feat(db): migration agent_calls pour journaliser les appels agent"
```

---

## Task 13 : Edge Function `agent-ping` — types et schémas partagés

**Files:**
- Create: `src/features/agent/types.ts`

- [ ] **Step 13.1: Créer les schémas zod partagés côté client**

`src/features/agent/types.ts` :

```typescript
import { z } from 'zod';

export const agentPingRequestSchema = z.object({
  prompt: z
    .string()
    .min(1, 'Le prompt ne peut pas être vide')
    .max(500, 'Le prompt est limité à 500 caractères'),
});

export type AgentPingRequest = z.infer<typeof agentPingRequestSchema>;

export const agentPingResponseSchema = z.object({
  text: z.string(),
  tokensIn: z.number().int().nonnegative(),
  tokensOut: z.number().int().nonnegative(),
  latencyMs: z.number().nonnegative(),
  costUsd: z.number().nonnegative(),
  callId: z.string().uuid(),
});

export type AgentPingResponse = z.infer<typeof agentPingResponseSchema>;

export const agentPingErrorSchema = z.object({
  error: z.enum(['invalid_input', 'upstream_error', 'db_error']),
  message: z.string().optional(),
  details: z.unknown().optional(),
});

export type AgentPingError = z.infer<typeof agentPingErrorSchema>;
```

- [ ] **Step 13.2: Vérifier**

```bash
pnpm typecheck && pnpm lint
```

- [ ] **Step 13.3: Commit**

```bash
git add src/features/agent/types.ts
git commit -m "feat(agent): schémas zod pour agent-ping (request/response/error)"
```

---

## Task 14 : Edge Function `agent-ping` — implémentation Deno

**Files:**
- Create: `supabase/functions/agent-ping/index.ts`, `supabase/functions/agent-ping/deno.json`

- [ ] **Step 14.1: Scaffold la fonction**

```bash
supabase functions new agent-ping
```

Cela crée `supabase/functions/agent-ping/index.ts` avec un template.

- [ ] **Step 14.2: Créer `supabase/functions/agent-ping/deno.json`**

```json
{
  "imports": {
    "@anthropic-ai/sdk": "npm:@anthropic-ai/sdk@^0.30.0",
    "@supabase/supabase-js": "npm:@supabase/supabase-js@^2.45.0",
    "zod": "npm:zod@^3.23.0"
  }
}
```

- [ ] **Step 14.3: Écrire l'implémentation `supabase/functions/agent-ping/index.ts`**

```typescript
import Anthropic from '@anthropic-ai/sdk';
import { createClient } from '@supabase/supabase-js';
import { z } from 'zod';

const requestSchema = z.object({
  prompt: z.string().min(1).max(500),
});

// Tarifs Claude Haiku 4.5 (USD per 1M tokens) — à revérifier contre la doc Anthropic
const PRICE_INPUT_PER_MTOK = 0.80;
const PRICE_OUTPUT_PER_MTOK = 4.00;

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

function jsonResponse(body: unknown, status: number): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });
}

async function sha256(text: string): Promise<string> {
  const buffer = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }
  if (req.method !== 'POST') {
    return jsonResponse({ error: 'invalid_input', message: 'POST requis' }, 405);
  }

  // 1. Valider l'input
  let parsed;
  try {
    const body = await req.json();
    parsed = requestSchema.safeParse(body);
  } catch {
    return jsonResponse({ error: 'invalid_input', message: 'JSON invalide' }, 400);
  }
  if (!parsed.success) {
    return jsonResponse(
      { error: 'invalid_input', details: parsed.error.issues },
      400,
    );
  }
  const { prompt } = parsed.data;

  // 2. Appeler Anthropic
  const apiKey = Deno.env.get('ANTHROPIC_API_KEY');
  if (!apiKey) {
    console.error('ANTHROPIC_API_KEY manquante dans les secrets');
    return jsonResponse({ error: 'upstream_error', message: 'Configuration manquante' }, 502);
  }
  const anthropic = new Anthropic({ apiKey });

  const startedAt = performance.now();
  let completion;
  try {
    completion = await anthropic.messages.create({
      model: 'claude-haiku-4-5-20251001',
      max_tokens: 200,
      system:
        'Tu es un tuteur de mathématiques pour lycéens français. Réponds en français, court, précis, sans jargon universitaire.',
      messages: [{ role: 'user', content: prompt }],
    });
  } catch (err) {
    console.error('Erreur Anthropic:', err);
    return jsonResponse({ error: 'upstream_error', message: String(err) }, 502);
  }
  const latencyMs = Math.round(performance.now() - startedAt);

  const text = completion.content
    .filter((block): block is Anthropic.TextBlock => block.type === 'text')
    .map((b) => b.text)
    .join('\n');
  const tokensIn = completion.usage.input_tokens;
  const tokensOut = completion.usage.output_tokens;
  const costUsd =
    (tokensIn * PRICE_INPUT_PER_MTOK) / 1_000_000 +
    (tokensOut * PRICE_OUTPUT_PER_MTOK) / 1_000_000;

  // 3. Insérer dans agent_calls
  const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
  const supabaseServiceRole = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
  const supabase = createClient(supabaseUrl, supabaseServiceRole);

  const inputHash = await sha256(prompt);
  const { data: inserted, error: insertErr } = await supabase
    .from('agent_calls')
    .insert({
      role: 'ping',
      input_hash: inputHash,
      input_jsonb: { prompt },
      output_jsonb: { text },
      tokens_in: tokensIn,
      tokens_out: tokensOut,
      latency_ms: latencyMs,
      cost_usd: costUsd,
      status: 'ok',
    })
    .select('id')
    .single();

  if (insertErr) {
    console.error('Erreur insert agent_calls:', insertErr);
    // On ne bloque pas l'utilisateur : on renvoie quand même la réponse texte
    return jsonResponse(
      { text, tokensIn, tokensOut, latencyMs, costUsd, callId: crypto.randomUUID() },
      200,
    );
  }

  return jsonResponse(
    { text, tokensIn, tokensOut, latencyMs, costUsd, callId: inserted.id },
    200,
  );
});
```

- [ ] **Step 14.4: Configurer le secret `ANTHROPIC_API_KEY` en local**

Créer `supabase/functions/.env` (non commité, ajouté par Supabase CLI au `.gitignore`) :

```
ANTHROPIC_API_KEY=sk-ant-...
```

(Obtenir la clé depuis https://console.anthropic.com/settings/keys)

- [ ] **Step 14.5: Servir les fonctions en local**

Dans un terminal séparé :

```bash
supabase functions serve agent-ping --env-file supabase/functions/.env
```

Expected : serveur local sur http://127.0.0.1:54321/functions/v1/agent-ping.

- [ ] **Step 14.6: Tester avec curl**

Dans un autre terminal, récupérer la clé anon locale (affichée par `supabase start`), puis :

```bash
curl -X POST http://127.0.0.1:54321/functions/v1/agent-ping \
  -H "Authorization: Bearer <ANON_KEY_LOCALE>" \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Explique en 2 phrases ce qu est un antécédent en maths."}'
```

Expected : réponse JSON avec `text`, `tokensIn`, `tokensOut`, `latencyMs`, `costUsd`, `callId`. Latence < 5s.

- [ ] **Step 14.7: Vérifier l'insertion en DB**

Dans Supabase Studio local (http://127.0.0.1:54323), ouvrir la table `agent_calls`.
Expected : une ligne avec `role = 'ping'`, les tokens, le coût.

- [ ] **Step 14.8: Commit**

```bash
git add supabase/functions/agent-ping/
git commit -m "feat(agent): Edge Function agent-ping (Claude Haiku + log DB)"
```

---

## Task 15 : Hook `useAgentPing` côté client

**Files:**
- Create: `src/features/agent/useAgentPing.ts`, `src/features/agent/useAgentPing.test.tsx`

- [ ] **Step 15.1: Écrire le test d'abord**

`src/features/agent/useAgentPing.test.tsx` :

```typescript
import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import type { ReactNode } from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { useAgentPingMutation } from './useAgentPing';

function wrapper({ children }: { children: ReactNode }) {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false }, mutations: { retry: false } } });
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
}

describe('useAgentPingMutation', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('appelle la Edge Function et renvoie la réponse', async () => {
    const mockResponse = {
      text: 'Un antécédent...',
      tokensIn: 42,
      tokensOut: 30,
      latencyMs: 1200,
      costUsd: 0.00015,
      callId: '11111111-1111-1111-1111-111111111111',
    };
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(JSON.stringify(mockResponse), { status: 200 }),
    );

    const { result } = renderHook(() => useAgentPingMutation(), { wrapper });
    result.current.mutate({ prompt: 'Test' });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data).toEqual(mockResponse);
  });

  it('gère une erreur 502 upstream', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(JSON.stringify({ error: 'upstream_error' }), { status: 502 }),
    );

    const { result } = renderHook(() => useAgentPingMutation(), { wrapper });
    result.current.mutate({ prompt: 'Test' });

    await waitFor(() => expect(result.current.isError).toBe(true));
    expect(result.current.error).toBeInstanceOf(Error);
  });
});
```

- [ ] **Step 15.2: Lancer le test — il doit échouer**

```bash
pnpm test src/features/agent/useAgentPing.test.tsx
```

Expected : FAIL (fichier non existant).

- [ ] **Step 15.3: Implémenter le hook**

`src/features/agent/useAgentPing.ts` :

```typescript
import { useMutation, useQuery } from '@tanstack/react-query';
import { supabase } from '../../lib/supabase';
import { env } from '../../lib/env';
import {
  agentPingResponseSchema,
  type AgentPingRequest,
  type AgentPingResponse,
} from './types';

async function callAgentPing(req: AgentPingRequest): Promise<AgentPingResponse> {
  const { data: sessionData } = await supabase.auth.getSession();
  const token = sessionData.session?.access_token ?? env.VITE_SUPABASE_ANON_KEY;

  const response = await fetch(`${env.VITE_SUPABASE_URL}/functions/v1/agent-ping`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      apikey: env.VITE_SUPABASE_ANON_KEY,
    },
    body: JSON.stringify(req),
  });

  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(`Agent-ping a échoué (${response.status}) : ${JSON.stringify(body)}`);
  }

  const raw = await response.json();
  return agentPingResponseSchema.parse(raw);
}

export function useAgentPingMutation() {
  return useMutation({
    mutationFn: callAgentPing,
  });
}

export type AgentCallHistoryItem = {
  id: string;
  role: string;
  status: string | null;
  tokens_in: number | null;
  tokens_out: number | null;
  latency_ms: number | null;
  cost_usd: number | null;
  created_at: string;
};

export function useAgentCallHistory() {
  return useQuery({
    queryKey: ['agent_calls', 'history'],
    queryFn: async (): Promise<AgentCallHistoryItem[]> => {
      const { data, error } = await supabase
        .from('agent_calls')
        .select('id, role, status, tokens_in, tokens_out, latency_ms, cost_usd, created_at')
        .order('created_at', { ascending: false })
        .limit(10);
      if (error) throw error;
      return data ?? [];
    },
    refetchInterval: 3000,
  });
}
```

- [ ] **Step 15.4: Lancer les tests**

```bash
pnpm test src/features/agent/useAgentPing.test.tsx
```

Expected : 2 tests passent.

- [ ] **Step 15.5: Commit**

```bash
git add src/features/agent/useAgentPing.ts src/features/agent/useAgentPing.test.tsx
git commit -m "feat(agent): hook useAgentPing + useAgentCallHistory"
```

---

## Task 16 : Page `/debug/agent`

**Files:**
- Create: `src/routes/DebugAgent.tsx`
- Modify: `src/App.tsx` (remplacer le placeholder)

- [ ] **Step 16.1: Créer `src/routes/DebugAgent.tsx`**

```typescript
import { useState } from 'react';
import { useAgentCallHistory, useAgentPingMutation } from '../features/agent/useAgentPing';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { TextArea } from '../components/ui/TextArea';

const DEFAULT_PROMPT = 'Explique en 2 phrases ce qu est un antécédent en maths.';

export default function DebugAgent() {
  const [prompt, setPrompt] = useState(DEFAULT_PROMPT);
  const mutation = useAgentPingMutation();
  const history = useAgentCallHistory();

  return (
    <div className="space-y-6 p-6 max-w-3xl mx-auto">
      <header>
        <h1 className="text-2xl font-bold">Debug — agent-ping</h1>
        <p className="text-sm text-neutral-600">
          Utilitaire de dev pour valider le flux agent bout-en-bout. Inaccessible en prod.
        </p>
      </header>

      <Card>
        <div className="space-y-3">
          <TextArea
            label="Prompt"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            maxLength={500}
          />
          <Button
            onClick={() => mutation.mutate({ prompt })}
            disabled={mutation.isPending || prompt.trim().length === 0}
            loading={mutation.isPending}
          >
            Tester l'agent
          </Button>
        </div>
      </Card>

      {mutation.isError && (
        <Card>
          <p className="text-error-600">Erreur : {(mutation.error as Error).message}</p>
        </Card>
      )}

      {mutation.data && (
        <Card>
          <h2 className="font-semibold mb-2">Réponse</h2>
          <p className="whitespace-pre-wrap">{mutation.data.text}</p>
          <dl className="grid grid-cols-2 gap-2 mt-4 text-sm">
            <dt>Tokens in</dt><dd>{mutation.data.tokensIn}</dd>
            <dt>Tokens out</dt><dd>{mutation.data.tokensOut}</dd>
            <dt>Latence</dt><dd>{mutation.data.latencyMs} ms</dd>
            <dt>Coût</dt><dd>{mutation.data.costUsd.toFixed(6)} USD</dd>
            <dt>callId</dt><dd className="font-mono text-xs">{mutation.data.callId}</dd>
          </dl>
        </Card>
      )}

      <Card>
        <h2 className="font-semibold mb-2">Historique (10 derniers)</h2>
        {history.isLoading && <p>Chargement…</p>}
        {history.data && (
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left">
                <th>Date</th><th>Rôle</th><th>Status</th><th>Tokens</th><th>Coût</th>
              </tr>
            </thead>
            <tbody>
              {history.data.map((c) => (
                <tr key={c.id} className="border-t">
                  <td>{new Date(c.created_at).toLocaleTimeString()}</td>
                  <td>{c.role}</td>
                  <td>{c.status ?? '-'}</td>
                  <td>{(c.tokens_in ?? 0) + (c.tokens_out ?? 0)}</td>
                  <td>{c.cost_usd?.toFixed(6) ?? '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>
    </div>
  );
}
```

- [ ] **Step 16.2: Remplacer le placeholder dans `App.tsx`**

Remplacer `DebugPlaceholder` par l'import de `DebugAgent` :

```typescript
import DebugAgent from './routes/DebugAgent';
// ...
{import.meta.env.DEV && <Route path="/debug/agent" element={<DebugAgent />} />}
```

Et supprimer la fonction `DebugPlaceholder`.

- [ ] **Step 16.3: Tester en dev bout-en-bout**

Prérequis : `supabase start` + `supabase functions serve agent-ping --env-file supabase/functions/.env` dans des terminaux séparés.

```bash
pnpm dev
```

Ouvrir http://localhost:5173/debug/agent, cliquer "Tester l'agent".
Expected : réponse Claude en < 5s, historique qui apparaît.

- [ ] **Step 16.4: Vérifier que la route est inaccessible en build prod**

```bash
pnpm build && pnpm preview
```

Ouvrir l'URL preview, visiter `/debug/agent`.
Expected : React Router ne match pas (page blanche ou 404 routing). Ctrl+C après vérification.

- [ ] **Step 16.5: Vérifier l'invariant de sécurité**

```bash
grep -r "@anthropic-ai/sdk" src/ ; echo "Code de sortie : $?"
grep -r "ANTHROPIC_API_KEY\|SERVICE_ROLE" dist/ ; echo "Code de sortie : $?"
```

Expected : aucun match dans les deux cas (code de sortie 1 pour grep = absence).

- [ ] **Step 16.6: Commit**

```bash
git add src/routes/DebugAgent.tsx src/App.tsx
git commit -m "feat(debug): page /debug/agent pour tester le flux agent-ping (DEV only)"
```

---

## Task 17 : Pipeline GitHub Actions

**Files:**
- Create: `.github/workflows/ci.yml`

- [ ] **Step 17.1: Créer `.github/workflows/ci.yml`**

```yaml
name: CI

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  check:
    name: Typecheck + Lint + Test + Build
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - uses: pnpm/action-setup@v3
        with:
          version: 9

      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: pnpm

      - name: Install dependencies
        run: pnpm install --frozen-lockfile

      - name: Typecheck
        run: pnpm typecheck

      - name: Lint
        run: pnpm lint

      - name: Test
        run: pnpm test

      - name: Build
        run: pnpm build
        env:
          VITE_SUPABASE_URL: https://chxtyxjbwiohesquqflq.supabase.co
          VITE_SUPABASE_ANON_KEY: ${{ secrets.VITE_SUPABASE_ANON_KEY }}
```

- [ ] **Step 17.2: Ajouter le secret GitHub**

Demander à l'utilisateur d'ajouter sur GitHub > Settings > Secrets and variables > Actions, un repository secret `VITE_SUPABASE_ANON_KEY` avec la clé anon du projet Supabase (récupérée dans le dashboard Supabase > API).

- [ ] **Step 17.3: Commit**

```bash
git add .github/workflows/ci.yml
git commit -m "chore(ci): pipeline GitHub Actions (typecheck + lint + test + build)"
```

---

## Task 18 : README + push de la branche

**Files:**
- Create: `README.md`

- [ ] **Step 18.1: Rédiger `README.md`**

```markdown
# Remédiation Différenciée IA

Plateforme web de remédiation adaptative en mathématiques pour élèves de lycée.
L'objectif pédagogique : diagnostiquer finement les lacunes en remontant un graphe de prérequis,
puis reconstruire les savoirs niveau par niveau, piloté par un agent IA.

Voir `CLAUDE.md` pour la vision pédagogique détaillée.

## Prérequis

- Node.js 20+ (`node -v`)
- pnpm 9+ (`npm i -g pnpm` si absent)
- Docker Desktop (pour Supabase local)
- Supabase CLI (`scoop install supabase` sur Windows, ou voir https://supabase.com/docs/guides/cli)
- Git

## Installation locale

\`\`\`bash
git clone https://github.com/karimbenssid-2002/Rem-diation-Diff-renci-e-IA.git
cd Rem-diation-Diff-renci-e-IA
pnpm install
cp .env.example .env.local
\`\`\`

Éditer `.env.local` avec les valeurs de `supabase start` (voir ci-dessous) ou les clés du projet cloud.

## Lancer le stack local

**Terminal 1 — Supabase (DB + Auth + Functions runtime)** :
\`\`\`bash
supabase start
\`\`\`
La CLI affiche les URLs et clés locales. Copier `API URL` et `anon key` dans `.env.local`.

**Terminal 2 — Edge Functions** :
\`\`\`bash
supabase functions serve agent-ping --env-file supabase/functions/.env
\`\`\`
Prérequis : créer `supabase/functions/.env` avec `ANTHROPIC_API_KEY=sk-ant-...` (obtenue sur https://console.anthropic.com).

**Terminal 3 — Frontend Vite** :
\`\`\`bash
pnpm dev
\`\`\`
Ouvrir http://localhost:5173.

## Pages disponibles

- `/` — page d'accueil (hero)
- `/eleve` — espace élève (placeholder L1, construit en L2+)
- `/prof` — espace prof (placeholder L1, construit en L2+)
- `/debug/agent` — utilitaire dev uniquement pour tester le flux agent-ping

## Scripts

- `pnpm dev` — serveur Vite
- `pnpm build` — build production
- `pnpm preview` — servir le build
- `pnpm typecheck` — vérification TypeScript
- `pnpm lint` — ESLint
- `pnpm test` — Vitest
- `pnpm format` — Prettier write

## Déploiement

- **Frontend** : Vercel déploie automatiquement sur push. Prod = branche `main`, preview = autres branches.
  Variables d'env à configurer dans le dashboard Vercel : `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`.
- **Edge Functions** : déploiement manuel via `supabase functions deploy agent-ping --project-ref chxtyxjbwiohesquqflq`.
- **Secrets Edge Functions** : `supabase secrets set ANTHROPIC_API_KEY=sk-ant-... --project-ref chxtyxjbwiohesquqflq`.
- **Migrations** : `supabase db push --project-ref chxtyxjbwiohesquqflq` (manuel après revue).

## Structure

\`\`\`
src/             # Frontend React
  lib/           # Singletons (supabase client, env, queryClient)
  components/    # ui/ (primitives) + layout/
  routes/        # Pages (Home, Eleve, Prof, DebugAgent)
  features/      # Regroupements verticaux par domaine (agent/, ...)
supabase/
  migrations/    # Migrations SQL versionnées
  functions/     # Edge Functions Deno
docs/            # Specs et plans d'implémentation
\`\`\`

## Workflow de contribution

- Une branche par livrable (`livrable-1-setup`, `livrable-2-schema`, …).
- PR vers `main`, CI verte obligatoire, relecture avant merge.
- Voir `docs/superpowers/specs/` pour les specs par livrable.
```

- [ ] **Step 18.2: Commit**

```bash
git add README.md
git commit -m "docs: README avec instructions setup local et structure projet"
```

- [ ] **Step 18.3: Pousser la branche**

```bash
git push -u origin livrable-1-setup
```

- [ ] **Step 18.4: Créer la PR**

```bash
gh pr create --title "Livrable 1 — Setup initial" --body "$(cat <<'EOF'
## Summary

- Scaffold Vite + React + TS strict + Tailwind v4 + Zustand + TanStack Query + React Router
- Charte visuelle et layout produits via skill `frontend-design`
- Edge Function `agent-ping` (Claude Haiku 4.5) avec log en base `agent_calls`
- Page `/debug/agent` (DEV only) pour valider le flux agent bout-en-bout
- CI GitHub Actions (typecheck + lint + test + build)

## Test plan

- [ ] CI GitHub verte sur cette PR
- [ ] En local : `pnpm dev` + `supabase start` + `supabase functions serve` → `/debug/agent` répond en < 5s
- [ ] `grep -r "@anthropic-ai/sdk" src/` → 0 match
- [ ] `pnpm build && grep -r "ANTHROPIC_API_KEY" dist/` → 0 match
- [ ] Une ligne apparaît dans `agent_calls` après un appel depuis `/debug/agent`
- [ ] `/debug/agent` inaccessible en build de prod

Voir `docs/superpowers/specs/2026-04-21-livrable-1-setup-design.md` pour la spec complète.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
EOF
)"
```

- [ ] **Step 18.5: Attendre CI verte + validation utilisateur**

Vérifier sur GitHub Actions que le workflow passe. Attendre l'approbation de l'utilisateur avant merge.

---

## Task 19 : Déploiement Vercel (prod)

**Files:** aucun (configuration dashboard)

- [ ] **Step 19.1: Demander à l'utilisateur de configurer les variables Vercel**

Dans le dashboard Vercel du projet `remediation-differenciee-ia` > Settings > Environment Variables, ajouter **pour Production ET Preview** :

- `VITE_SUPABASE_URL` = `https://chxtyxjbwiohesquqflq.supabase.co`
- `VITE_SUPABASE_ANON_KEY` = (clé anon depuis dashboard Supabase > API)

- [ ] **Step 19.2: Vérifier les settings de build Vercel**

Dashboard Vercel > Settings > Build & Deployment :
- Framework Preset : Vite
- Build Command : `pnpm build`
- Output Directory : `dist`
- Install Command : `pnpm install --frozen-lockfile`
- Root Directory : `./` (par défaut)

- [ ] **Step 19.3: Déclencher un preview deployment**

Pusher un commit vide ou re-push pour déclencher le build :

```bash
git commit --allow-empty -m "chore: trigger vercel preview"
git push
```

Expected : URL preview accessible affichant Home avec hero.

- [ ] **Step 19.4: Merger la PR vers main**

Après validation utilisateur et CI verte, merger la PR sur GitHub.
Expected : déploiement prod automatique sur l'URL stable Vercel.

---

## Task 20 : Déploiement Edge Function et migration prod

**Files:** aucun

- [ ] **Step 20.1: Configurer le secret Anthropic en prod**

```bash
supabase secrets set ANTHROPIC_API_KEY=sk-ant-... --project-ref chxtyxjbwiohesquqflq
```

Expected : `Finished supabase secrets set.`

- [ ] **Step 20.2: Déployer la Edge Function `agent-ping`**

```bash
supabase functions deploy agent-ping --project-ref chxtyxjbwiohesquqflq
```

Expected : `Deployed Function agent-ping`.

- [ ] **Step 20.3: Pousser la migration `agent_calls` en prod**

```bash
supabase db push --project-ref chxtyxjbwiohesquqflq
```

Expected : confirmation de la migration appliquée. Vérifier dans le Supabase Studio cloud que la table `agent_calls` existe.

- [ ] **Step 20.4: Tester end-to-end en prod via curl**

```bash
curl -X POST https://chxtyxjbwiohesquqflq.supabase.co/functions/v1/agent-ping \
  -H "Authorization: Bearer <ANON_KEY_PROD>" \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Explique en 2 phrases ce qu est un antécédent en maths."}'
```

Expected : réponse JSON avec tokens et callId. Vérifier qu'une ligne apparaît dans `agent_calls` (dashboard Supabase).

- [ ] **Step 20.5: Validation finale utilisateur**

Présenter à l'utilisateur :
- URL Vercel prod avec Home qui s'affiche.
- Ligne `agent_calls` en prod.
- CI verte sur `main`.

Attendre le go final pour clôturer le Livrable 1 et enchaîner sur le Livrable 2.

---

## Critères de sortie — Definition of Done

À valider conjointement avec l'utilisateur avant de passer au Livrable 2 :

- [ ] CI GitHub verte sur `main`.
- [ ] URL Vercel prod affiche le site responsive mobile-first sans erreur console.
- [ ] En dev local : `/debug/agent` réussit un appel Claude en < 5s et insère une ligne dans `agent_calls`.
- [ ] `grep -r "@anthropic-ai/sdk" src/` → 0 match.
- [ ] `pnpm build && grep -r "ANTHROPIC_API_KEY\|SERVICE_ROLE" dist/` → 0 match.
- [ ] `/debug/agent` inaccessible en build de prod.
- [ ] Appel curl bout-en-bout en prod réussit.
- [ ] Ligne `agent_calls` visible en prod après appel.
- [ ] README suivi à la lettre sur une machine fraîche fait tourner l'app en local.

---

*Fin du plan. Exécution recommandée : subagent-driven-development avec review entre chaque task.*
