# Livrable 1 — Setup du projet (Design)

**Date** : 2026-04-21
**Projet** : Remédiation Différenciée IA
**Portée** : scaffold Vite/React/TS + Tailwind v4 + Supabase + agent IA de démonstration
**Statut** : brouillon en attente de validation utilisateur

---

## 1. Contexte et objectifs

### 1.1 Position dans le projet

Ce livrable est le **premier** de la liste définie dans `CLAUDE.md` section 10. Son but n'est pas de livrer une fonctionnalité pédagogique — aucune logique de remédiation n'est implémentée ici — mais de **valider de bout en bout la chaîne technique critique** :

```
client React  →  Edge Function Supabase  →  API Anthropic  →  DB  →  UI
```

Si cette chaîne tient, tous les livrables suivants s'appuient dessus. Si elle casse quelque part (CORS, secrets, quotas, latence, bundling du SDK Anthropic côté client, RLS Supabase), on le découvre maintenant et non au Livrable 6.

### 1.2 Ce que livre ce sprint

- Un site web (pas encore PWA) déployé sur Vercel, avec 3 pages squelettes accessibles.
- Une Edge Function `agent-ping` qui appelle Claude Haiku 4.5 et journalise l'appel.
- Une page `/debug/agent` (dev uniquement) pour tester ce flux.
- Une CI GitHub qui bloque les merges cassés (typecheck/lint/test/build).
- Une convention de migrations Supabase versionnées dans le repo.

### 1.3 Ce que ce livrable ne fait **pas**

Explicitement exclu pour ne pas diluer le périmètre :
- Auth (aucun login, aucune protection de route) — reporté au Livrable 2.
- Schéma pédagogique (tables `chapters`, `competences`, `obstacles`, etc.) — Livrable 2. Seule la table `agent_calls` est créée, car elle héberge les logs de `agent-ping`.
- Les 4 rôles agents réels (diagnoser, reformulator, generator, explainer) — Livrable 6. Ici, uniquement `agent-ping` en démo.
- PWA (manifest, Service Worker, offline) — Livrable 12.
- Rendu KaTeX effectif (la lib est installée mais aucune formule n'est rendue) — Livrable 9.
- JSXGraph / GeoGebra — choix différé au Livrable 9.

---

## 2. Décisions techniques

### 2.1 Stack frontend

| Domaine | Choix | Motivation |
|---|---|---|
| Build | Vite 5 + React 18 | Stack existante du projet `math-info-app-pwa`, écosystème solide |
| Langage | TypeScript strict (`strict`, `noUncheckedIndexedAccess`, `noImplicitAny`) | CLAUDE.md §9 impose TS strict, `any` interdit sauf justification |
| Package manager | pnpm | Lockfile déterministe, disk-space efficient, standard 2025 |
| Styling | Tailwind v4 (config CSS-first `@theme`) | Validé — engine Rust rapide, plus moderne |
| Typographie markdown | `@tailwindcss/typography` | Futur rendu des cours en markdown |
| State local | Zustand | Léger, typesafe, pas de Provider imbriqué |
| Cache serveur | TanStack Query v5 | Intégration native avec les Edge Functions, invalidation fine |
| Router | React Router v6 | Plus universel que TanStack Router, moins de risque sur la bascule PWA L12 |
| Maths | KaTeX + `katex-react` | CLAUDE.md §5, plus léger que MathJax |
| Validation | `zod` | Validation stricte des env vars ET des sorties agents |
| Tests | Vitest + React Testing Library | Aligné CLAUDE.md §9 |
| Qualité | ESLint (`@typescript-eslint`, `react-hooks`) + Prettier + Husky | Pre-commit : typecheck + lint + test sur fichiers modifiés |

### 2.2 Stack backend / DB

| Domaine | Choix | Motivation |
|---|---|---|
| DB | Supabase Postgres (projet `chxtyxjbwiohesquqflq`) | Infra utilisateur existante |
| Dev local | Supabase CLI + Docker Desktop | Validé — migrations versionnées, Edge Functions testables offline |
| Edge Functions | Deno runtime Supabase | Standard Supabase, déploiement `supabase functions deploy` |
| SDK Anthropic | `@anthropic-ai/sdk` côté Edge Function **uniquement** | La clé API ne doit jamais atteindre le bundle client |
| Modèle agent (L1) | `claude-haiku-4-5` | Le moins cher, suffisant pour un ping de démo |

### 2.3 Séparation stricte client/serveur

**Invariant** : aucun import du SDK Anthropic dans `src/`. Test de non-régression : `grep -r "@anthropic-ai/sdk" src/` doit renvoyer zéro ligne.

**Invariant** : aucune variable préfixée `ANTHROPIC_` ou `SERVICE_ROLE` ne doit apparaître dans le bundle Vite. Test : `grep -r "ANTHROPIC_API_KEY\|SERVICE_ROLE" dist/` doit renvoyer zéro ligne après `pnpm build`.

### 2.4 Méthodologie de conception UI — skill `frontend-design`

Toute la conception visuelle et interactive (AppShell, Header, Footer, pages `/`, `/eleve`, `/prof`, `/debug/agent`, primitives `components/ui/`) sera réalisée **en invoquant le skill `frontend-design:frontend-design`** au moment de l'implémentation, pas en mode "code React générique".

**Raisons** :
- Le projet a une identité pédagogique forte (remédiation adaptative, cible élèves de lycée) qui doit transparaître dès la page d'accueil — pas une énième UI SaaS générique.
- L'UI doit être **mobile-first** réellement pensée (pas juste "responsive avec Tailwind"), avec hiérarchie visuelle claire pour des élèves qui consulteront sur smartphone.
- L'accessibilité WCAG AA (imposée par CLAUDE.md §5) et les contrastes doivent être intégrés dès la charte, pas rattrapés ensuite.
- Le skill `frontend-design` cadre la production d'interfaces distinctives et évite les tics esthétiques IA génériques (dégradés violets, cards flottantes, ombres molles partout).

**Périmètre d'application au L1** :
- Charte visuelle minimale (palette, typographie, espacements, radius, tokens Tailwind v4 via `@theme`).
- Layout `AppShell` responsive mobile-first.
- Page d'accueil avec un hero qui communique la proposition de valeur ("remédiation différenciée, pilotée par une IA qui comprend tes lacunes").
- Pages `/eleve` et `/prof` : placeholders identifiables mais pas creusées fonctionnellement.
- Page `/debug/agent` : utilitaire dev, design fonctionnel minimal mais lisible.
- Primitives `Button`, `Card`, `Input`, `TextArea` — suffisantes pour le L1.

**Périmètre reporté** :
- Écran diagnostic, écran cours, écran bilan, UI prof complète : Livrables 9 et 10, qui réinvoqueront `frontend-design` avec un brief dédié à chaque écran.

---

## 3. Structure de dossiers

```
remediation-differenciee-ia/
├── .github/
│   └── workflows/
│       └── ci.yml                  # typecheck + lint + test + build sur PR
├── public/
│   └── favicon.svg
├── src/
│   ├── main.tsx
│   ├── App.tsx                     # <RouterProvider />
│   ├── index.css                   # Tailwind v4 + @theme global
│   ├── routes/
│   │   ├── Home.tsx                # "/"
│   │   ├── Eleve.tsx               # "/eleve"
│   │   ├── Prof.tsx                # "/prof"
│   │   └── DebugAgent.tsx          # "/debug/agent" (DEV uniquement)
│   ├── components/
│   │   ├── layout/
│   │   │   ├── AppShell.tsx
│   │   │   ├── Header.tsx
│   │   │   └── Footer.tsx
│   │   └── ui/                     # primitives (Button, Card, ...)
│   ├── lib/
│   │   ├── supabase.ts             # createClient singleton
│   │   ├── queryClient.ts          # config TanStack Query
│   │   └── env.ts                  # parseur zod des VITE_ env vars
│   ├── features/
│   │   └── agent/
│   │       ├── useAgentPing.ts     # hook TanStack Query
│   │       └── types.ts            # schéma zod de la réponse
│   ├── stores/                     # (vide au L1)
│   └── test/
│       └── setup.ts                # config Vitest + RTL
├── supabase/
│   ├── config.toml                 # généré par supabase init
│   ├── migrations/
│   │   └── 20260421000000_agent_calls.sql
│   └── functions/
│       └── agent-ping/
│           ├── index.ts            # Edge Function Deno
│           └── deno.json
├── docs/
│   └── superpowers/
│       └── specs/
│           └── 2026-04-21-livrable-1-setup-design.md
├── .env.example
├── .eslintrc.cjs
├── .gitignore
├── .prettierrc
├── CLAUDE.md
├── README.md
├── index.html
├── package.json
├── pnpm-lock.yaml
├── postcss.config.js
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

**Principes organisationnels** :
- `features/` pour les regroupements verticaux par domaine métier (agent, puis session, chapter, …).
- `components/ui/` pour les primitives réutilisables sans logique métier.
- `lib/` pour les singletons techniques (clients, validateurs, config).
- `supabase/functions/` versionné — chaque prompt et chaque logique agent sera reviewable en PR.
- Aucune dépendance croisée : rien dans `src/` ne dépend de Node/Deno, rien dans `supabase/functions/` ne dépend de React. Les types partagés (schémas `zod`) sont dupliqués temporairement ; on les extraira en `packages/shared/` quand on aura 3+ Edge Functions.

---

## 4. Variables d'environnement

Deux scopes strictement disjoints :

### 4.1 Client (`.env.local`, jamais commité)

```
VITE_SUPABASE_URL=https://chxtyxjbwiohesquqflq.supabase.co
VITE_SUPABASE_ANON_KEY=<clé publique anon, OK d'être dans le bundle>
```

Validation au boot via `src/lib/env.ts` (schéma `zod`) : si une variable manque ou est mal formée, l'app crashe explicitement avec un message clair plutôt que de laisser passer un `undefined` sournois.

### 4.2 Edge Functions (secrets Supabase, `supabase secrets set`)

```
ANTHROPIC_API_KEY=sk-ant-...
SUPABASE_SERVICE_ROLE_KEY=<injecté automatiquement par Supabase>
```

**Jamais** préfixés `VITE_`. **Jamais** commités. Stockés uniquement dans le coffre Supabase.

### 4.3 Fichier `.env.example` (commité)

Contient les noms de variables avec valeurs vides / placeholders, pour permettre à un contributeur de savoir quoi remplir sans exposer de secrets.

---

## 5. Flux agent bout-en-bout

### 5.1 Diagramme du parcours d'appel

```
┌─────────────┐   POST /functions/v1/agent-ping   ┌─────────────────┐
│  React UI   │ ────────────────────────────────> │  Edge Function  │
│ /debug/agent│   { prompt: "Explique en 2..." }  │  agent-ping     │
└─────────────┘                                   └────────┬────────┘
      ▲                                                    │
      │                                                    │ 1. Valide input (zod)
      │                                                    │ 2. Appelle Anthropic
      │                                                    │    (claude-haiku-4-5)
      │                                                    ▼
      │                                           ┌─────────────────┐
      │   JSON: {text, tokensIn, tokensOut,       │  Anthropic API  │
      │          latencyMs, callId}               └────────┬────────┘
      │                                                    │ 3. Retour + usage
      │                                                    ▼
      │                                           ┌─────────────────┐
      └───────────────────────────────────────────│ Insert agent_   │
                                 6. Retourne      │ calls (DB)      │
                                                  └─────────────────┘
                                                         4. Log structuré
                                                         5. Gère erreurs (400/502/500)
```

### 5.2 Edge Function `agent-ping`

**Responsabilités minimales** :
1. Accepte uniquement les requêtes avec un JWT Supabase valide (anon ou authenticated — distinction reportée au L2).
2. Valide l'input via `zod` : `{ prompt: string (1..500 chars) }`. Input invalide → 400.
3. Appelle Anthropic (`claude-haiku-4-5`, `max_tokens: 200`, system prompt court figé) avec timeout de 15 s.
4. Insère une ligne dans `agent_calls` :
   - `role = "ping"`
   - `input_hash = sha256(prompt)` (pour déduplication future et traçabilité)
   - `input_jsonb`, `output_jsonb`
   - `tokens_in`, `tokens_out`
   - `latency_ms`
   - `cost_usd` (calculé : `tokens_in × $0.80/M + tokens_out × $4/M` — tarif Haiku 4.5, à valider au moment de l'implémentation contre la doc Anthropic à jour)
   - `status` ∈ `{"ok", "validation_failed", "upstream_error", "db_error"}`
5. Renvoie `{ text, tokensIn, tokensOut, latencyMs, callId }`.
6. Gère trois familles d'erreurs explicites :
   - Validation input (zod) → HTTP 400, corps `{error: "invalid_input", details: [...]}`.
   - Upstream Anthropic (timeout, 5xx, quota) → HTTP 502, corps `{error: "upstream_error", message: "..."}`.
   - DB insert → HTTP 500, corps `{error: "db_error"}`, mais la réponse texte est quand même renvoyée à l'UI (on ne bloque pas l'utilisateur pour un log raté).

### 5.3 Table `agent_calls` (migration L1)

Extraite du schéma complet de CLAUDE.md §6, avec `session_id` et `prompt_id` **nullables** pour permettre des appels hors session (cas `agent-ping`). Les autres tables agents (`agent_prompts`, `generated_questions`, `agent_feedback`) arriveront au L2 ou L6.

```sql
-- 20260421000000_agent_calls.sql
create table agent_calls (
  id uuid primary key default gen_random_uuid(),
  session_id uuid,                   -- nullable au L1 (FK ajoutée au L2 avec sessions)
  role text not null,
  prompt_id uuid,                    -- nullable au L1 (FK ajoutée au L6 avec agent_prompts)
  input_hash text not null,
  input_jsonb jsonb,
  output_jsonb jsonb,
  tokens_in int,
  tokens_out int,
  latency_ms int,
  cost_usd numeric,
  status text,
  created_at timestamptz default now()
);

create index agent_calls_created_at_idx on agent_calls (created_at desc);
create index agent_calls_role_idx on agent_calls (role);
```

### 5.4 Page `/debug/agent`

- Accessible uniquement si `import.meta.env.DEV === true`. En build de prod, la route n'est même pas montée dans le routeur.
- Contenu :
  - `<textarea>` pré-rempli avec `"Explique en 2 phrases ce qu'est un antécédent en maths."`
  - Bouton "Tester l'agent" (désactivé pendant l'appel, spinner visible).
  - Après appel : bloc résultat avec `text`, `tokensIn`, `tokensOut`, `latencyMs`, `cost_usd`, `callId`, et un lien vers le dashboard Supabase de la ligne `agent_calls`.
  - Historique : les 10 derniers appels (TanStack Query sur `agent_calls` `order by created_at desc limit 10`).
- Hook `useAgentPing` : `useMutation` pour l'appel, `useQuery` pour l'historique.

---

## 6. Déploiement et CI/CD

### 6.1 GitHub Actions (`.github/workflows/ci.yml`)

Déclenchement : push sur n'importe quelle branche, PR sur `main`.

Étapes séquentielles (fail-fast) :
1. `actions/checkout@v4`
2. `pnpm/action-setup@v3` (pnpm 9.x)
3. `actions/setup-node@v4` (Node 20, cache pnpm)
4. `pnpm install --frozen-lockfile`
5. `pnpm typecheck` (`tsc --noEmit`)
6. `pnpm lint` (ESLint sur `src/` uniquement — les Edge Functions Deno utiliseront `deno lint` dans leur propre script ajouté au L6 quand on aura plusieurs fonctions)
7. `pnpm test` (Vitest, pas de watch, couverture optionnelle)
8. `pnpm build` (Vite, vérifie que le bundle produit)

Pas de déploiement depuis GitHub Actions — Vercel déploie automatiquement via son intégration GitHub native.

### 6.2 Vercel

- Projet `remediation-differenciee-ia` déjà créé par l'utilisateur, connecté au repo GitHub.
- Configuration : framework preset = Vite, build command = `pnpm build`, output directory = `dist`, install command = `pnpm install --frozen-lockfile`.
- Variables d'environnement à définir dans le dashboard Vercel (prod + preview) :
  - `VITE_SUPABASE_URL`
  - `VITE_SUPABASE_ANON_KEY`
- Branche `main` → production (URL stable), autres branches → preview URLs automatiques.

### 6.3 Supabase Edge Functions

Déploiement manuel au L1 (pas de CI, pas de justification pour une fonction unique) :

```
supabase functions deploy agent-ping --project-ref chxtyxjbwiohesquqflq
supabase secrets set ANTHROPIC_API_KEY=sk-ant-... --project-ref chxtyxjbwiohesquqflq
```

Automatisation via GitHub Actions déclenchée quand on dépassera 2 fonctions (non-objectif L1).

### 6.4 Migrations SQL — workflow

1. `supabase migration new <nom>` → crée un fichier horodaté dans `supabase/migrations/`.
2. `supabase db reset` → rejoue toutes les migrations sur la DB locale.
3. Commit de la migration.
4. Après merge : `supabase db push --project-ref chxtyxjbwiohesquqflq` (manuel, validé par l'utilisateur).

### 6.5 Convention de branches

- `main` : toujours déployable, toujours vert.
- Une branche par livrable (`livrable-1-setup`, `livrable-2-schema`, …).
- PR review : CI verte obligatoire, relecture utilisateur obligatoire avant merge.

---

## 7. Critères d'acceptation ("done")

À la fin du Livrable 1, les assertions suivantes doivent être vraies :

### 7.1 Critères fonctionnels

- [ ] `git clone` + `pnpm install` + `pnpm dev` suffisent à lancer l'app localement (README suivi en aveugle).
- [ ] L'URL Vercel de prod affiche le site : 3 pages accessibles (`/`, `/eleve`, `/prof`), layout responsive mobile-first, zéro erreur dans la console navigateur.
- [ ] En dev, `http://localhost:5173/debug/agent` permet de cliquer sur "Tester l'agent" et reçoit une réponse Claude en moins de 5 s.
- [ ] La ligne correspondante apparaît dans la table `agent_calls` (locale ET prod) avec tokens et coût renseignés.
- [ ] `supabase start` + `supabase functions serve` fonctionnent localement sans erreur.

### 7.2 Critères de sécurité

- [ ] `grep -r "@anthropic-ai/sdk" src/` → 0 résultat.
- [ ] `pnpm build && grep -r "ANTHROPIC_API_KEY\|SERVICE_ROLE" dist/` → 0 résultat.
- [ ] La page `/debug/agent` est inaccessible en build de prod : `pnpm build && pnpm preview` puis visite `/debug/agent` → 404 ou redirect vers `/`.
- [ ] Aucune clé ni secret n'est commité dans le repo (scan `.env.example` vs `.env.local`).

### 7.3 Critères de qualité

- [ ] CI GitHub Actions verte sur `main` après merge de la PR L1.
- [ ] `pnpm typecheck` passe sans erreur.
- [ ] `pnpm lint` passe sans erreur.
- [ ] `pnpm test` passe — au minimum : un test Vitest sur `src/lib/env.ts` (validation zod des env vars), un test sur le hook `useAgentPing` avec mock `fetch`.
- [ ] `pnpm build` produit un bundle sans warning bloquant.

### 7.4 Critères de robustesse

- [ ] Couper la connexion internet avant de cliquer "Tester l'agent" → l'UI affiche une erreur réseau claire ("Connexion au serveur impossible"), pas de crash React. Le `fetch` échoue côté navigateur, la `useMutation` passe en `isError`, l'UI rend un état d'erreur.
- [ ] Simuler une panne upstream Anthropic (en dev : débrancher temporairement `ANTHROPIC_API_KEY`) → la Edge Function renvoie un 502 structuré, l'UI affiche "Agent indisponible", pas de crash.
- [ ] Envoyer un prompt vide → 400 avec message explicite côté UI.
- [ ] Envoyer un prompt de 10 000 caractères → 400 avec message explicite (limite 500 caractères).

---

## 8. Risques identifiés et mitigations

| Risque | Probabilité | Impact | Mitigation |
|---|---|---|---|
| Incompatibilité Tailwind v4 avec un plugin | Moyenne | Moyen | v4 est stable depuis 2025, écosystème rattrapé. Si blocage, repli sur v3 documenté en 1 commit. |
| Edge Function CORS mal configurée | Haute | Fort | Tester tôt avec `curl` ET depuis l'UI. Supabase CLI `serve` reproduit le comportement prod. |
| Tarif Anthropic mal calculé → dérive budget | Faible | Moyen | Afficher le coût cumulé dans la page `/debug/agent` pendant les tests. Tarif à re-vérifier contre la doc officielle au moment du code. |
| Docker Desktop non installé sur la machine | Faible | Bloquant | Prérequis explicite dans le README. Lien de download fourni. |
| Clé Anthropic fuite dans le bundle | Faible | Critique | Deux tests `grep` en critère d'acceptation. Convention : `ANTHROPIC_*` interdit dans `src/`. |
| Vercel déploie une preview avec des env vars prod | Moyenne | Moyen | Documenter clairement les env vars Vercel par environnement. Commiter un `.env.example` exhaustif. |

---

## 9. Hors-scope explicite (pour la phase de planification)

Le plan d'implémentation qui découlera de ce design ne devra **pas** inclure :
- D'écran de login ou de signup.
- De tables `chapters`, `competences`, `obstacles`, `questions`, `choices`, `students`, `sessions`, `session_steps`, `agent_prompts`, `generated_questions`, `agent_feedback`.
- De manifest PWA, de Service Worker, d'icônes multi-résolutions.
- D'i18n (français hardcodé dans l'UI pour l'instant).
- De rendu de formule KaTeX.
- De graphique JSXGraph/GeoGebra.
- De fonction agent autre que `agent-ping`.

Tout ce qui précède appartient aux livrables suivants et sera brainstormé / spec'é à son tour.

---

## 10. Prochaines étapes après validation

1. Utilisateur relit ce spec et demande des ajustements si besoin.
2. Une fois validé, passage au skill `superpowers:writing-plans` pour transformer ce design en plan d'implémentation étape par étape (commits atomiques, ordre d'exécution, points de validation intermédiaires).
3. Exécution du plan avec validations intermédiaires de l'utilisateur à chaque étape non-triviale. Au moment des étapes UI (charte visuelle, AppShell, page d'accueil, primitives), invocation du skill `frontend-design:frontend-design` pour produire une interface distinctive et de qualité production (voir §2.4).
4. Au commit initial du Livrable 1 (`git init` + premier push), ce document spec sera inclus dans l'historique.
