# Projet — Plateforme de Remédiation Différenciée IA (Mathématiques)

> Prompt de démarrage pour Claude Code — à placer à la racine du projet en tant que `CLAUDE.md` ou `PROMPT.md`.

---

## 1. Contexte

Je suis enseignant de mathématiques et de NSI/SNT dans un lycée MLF (Mission Laïque Française) au Maroc, rattaché à l'AEFE (Agence pour l'Enseignement Français à l'Étranger). J'enseigne au collège et au lycée dans le système éducatif français (BO 2019). Le programme de référence est donc celui du Bulletin Officiel français, appliqué avec les spécificités AEFE.

Je construis une plateforme web de **remédiation adaptative** destinée à mes élèves. L'objectif pédagogique central : **diagnostiquer finement les lacunes en remontant le graphe des prérequis**, puis reconstruire les savoirs niveau par niveau jusqu'à la compétence cible.

Le projet s'appelle **"Remédiation Différenciée IA"**. Il démarre avec les mathématiques (seconde en priorité, puis collège et première), et sera étendu à la NSI dans une seconde phase.

## 2. Principe pédagogique fondateur

Contrairement aux plateformes classiques qui proposent une remédiation plate (même série d'exercices pour tous), cette plateforme fonctionne en **descente adaptative dans un graphe de compétences, pilotée par un agent IA** :

1. L'élève commence par une **évaluation diagnostique au niveau cible** (par ex. "résoudre graphiquement f(x) = k en seconde").
2. Si une lacune est détectée, **un agent IA (Claude)** analyse les réponses de l'élève, identifie la nature précise de l'obstacle rencontré (pas seulement "faux", mais **pourquoi c'est faux**), et décide du prérequis vers lequel descendre.
3. L'agent génère alors une **remédiation personnalisée** pour cet élève : point de cours reformulé selon son profil d'erreur, exercices ciblés sur son obstacle précis, explications adaptées à sa verbalisation.
4. Si les lacunes persistent, l'agent descend au **niveau −2**, puis **−3** si nécessaire, en reconstituant à chaque étape le raisonnement de l'élève.
5. Dès qu'une notion est maîtrisée, l'agent **remonte d'un cran** et revalide la compétence du niveau au-dessus, jusqu'à atteindre la compétence cible.

C'est du **diagnostic par régression** avec reconstruction ascendante, **piloté par un agent IA** qui personnalise chaque étape. La remédiation est **unique à chaque élève** : deux élèves en difficulté sur la même compétence cible auront des parcours, des cours reformulés et des exercices totalement différents selon la nature réelle de leur lacune et leur manière de raisonner.

**Sans l'agent IA, ce projet n'a pas d'identité** : il deviendrait une énième plateforme d'exercices pré-écrits avec arborescence statique. L'agent IA est le cœur différenciant — il transforme un graphe de compétences inerte en un tuteur qui s'adapte réellement.

## 3. Exemple concret — chapitre pilote

**Chapitre pilote** : Résolution graphique d'équations et d'inéquations (Seconde GT, programme BO 2019).

**Compétences cibles** (niveau 0) :
- C1 : Résoudre graphiquement f(x) = k
- C2 : Résoudre graphiquement f(x) ≤ k ou ≥ k
- C3 : Résoudre graphiquement f(x) = g(x)
- C4 : Résoudre graphiquement f(x) ≤ g(x)

**Graphe de prérequis déjà cartographié** (à coder dans l'application, voir section 6) :

| Niveau | ID | Compétence | Prérequis |
|---|---|---|---|
| 0 | C1 | Résoudre f(x) = k graphiquement | P1, P2, P5 |
| 0 | C2 | Résoudre f(x) ≤ k ou ≥ k graphiquement | P1, P2, P3 |
| 0 | C3 | Résoudre f(x) = g(x) graphiquement | P1, P2 |
| 0 | C4 | Résoudre f(x) ≤ g(x) graphiquement | P1, P2, P3 |
| −1 | P1 | Lire image et antécédent sur une courbe | P4, P5 |
| −1 | P2 | Notion de fonction, notation f(x), domaine | P4 |
| −1 | P3 | Exprimer une solution en intervalles (∪, crochets) | P5, P6 |
| −2 | P4 | Repère orthogonal — coordonnées d'un point | P8, P9 |
| −2 | P5 | Intervalles — notation, bornes, crochets | P8 |
| −2 | P6 | Inégalités — manipulation, inversion si × négatif | P8 |
| −2 | P7 | Droite graduée — placer et lire des valeurs | P8 |
| −3 | P8 | Nombres relatifs — comparaison, signes | ∅ |
| −3 | P9 | Paire de coordonnées (x ; y) — ordre, axes | ∅ |

**Obstacles didactiques identifiés** (étiquettes pour les distracteurs des QCM) :
- `obs-A` — Confusion abscisse/ordonnée (lire la solution sur le mauvais axe)
- `obs-B` — Direction de lecture pour f(x)=k (verticale au lieu d'horizontale)
- `obs-C` — Sens du crochet (inégalité stricte vs large)
- `obs-D` — Notation intervalle (écrire la solution avec ∪ et crochets)
- `obs-E` — Position relative des courbes (au-dessus / en dessous selon sens)
- `obs-F` — Solutions multiples ou absence de solution
- `obs-G` — Domaine de définition (chercher des solutions hors du domaine)

Chaque distracteur dans chaque QCM doit être étiqueté avec l'obstacle qu'il révèle. Exemple :

```json
{
  "question": "Résoudre graphiquement f(x) = 2 sur cette courbe",
  "choices": [
    { "text": "x = 1 et x = 4", "correct": true },
    { "text": "x = 2", "obstacle": "obs-A", "explanation": "Tu as confondu abscisse et ordonnée : 2 est la valeur de f(x), pas de x." },
    { "text": "f(x) = 1 et f(x) = 4", "obstacle": "obs-B", "explanation": "Tu donnes des images au lieu d'antécédents : les solutions sont des valeurs de x." },
    { "text": "Pas de solution", "obstacle": "obs-F", "explanation": "La droite y = 2 coupe bien la courbe — il faut chercher les abscisses des intersections." }
  ]
}
```

Cet étiquetage permet au moteur de **sauter directement au bon prérequis** sans faire descendre inutilement tout le graphe.

## 4. Workflow de construction d'un chapitre

Quand je t'indique un nouveau chapitre à intégrer (par ex. "fonctions affines en seconde", "trigonométrie en troisième"), tu appliques le workflow suivant **et tu me demandes validation à chaque étape avant de passer à la suivante** :

**Étape 1 — Recherche didactique**
- Recherche web sur les points clés du chapitre dans le programme officiel (BO 2019).
- Recherche sur les difficultés d'apprentissage et erreurs classiques documentées.
- Recherche sur les prérequis attendus (niveau inférieur).

**Étape 2 — Bilan de recherche**
- Rédige un document synthèse (en markdown) avec : ancrage programme, compétences cibles, obstacles didactiques, prérequis identifiés.
- Présente-le-moi pour validation avant de coder quoi que ce soit.

**Étape 3 — Construction du graphe**
- À partir du bilan, rédige le graphe de compétences sous forme de fichier JSON, avec tous les nœuds, niveaux, dépendances, obstacles.
- Ce graphe doit venir enrichir la base Supabase.

**Étape 4 — Rédaction des QCM diagnostics**
- Pour chaque nœud du graphe, rédige 3 à 5 questions diagnostiques.
- Chaque distracteur doit être étiqueté avec l'obstacle qu'il révèle.
- Chaque question doit avoir une explication pédagogique en cas d'erreur.

**Étape 5 — Rédaction des points de cours**
- Pour chaque nœud prérequis (niveaux −1, −2, −3), rédige un point de cours court, clair, avec exemples.

**Étape 6 — Intégration et test**
- Ajout dans la base, test du parcours adaptatif, ajustements.

## 5. Stack technique imposée

Le projet s'intègre dans mon écosystème existant :

- **Frontend** : React + Vite (TypeScript), déployé sur **Vercel**.
- **Backend / DB** : **Supabase** (PostgreSQL, auth, storage, RLS).
- **Rendu mathématique** : KaTeX (préféré à MathJax pour la performance).
- **Graphiques interactifs** : JSXGraph ou GeoGebra embedded pour les courbes à lire.
- **Génération dynamique d'exercices** : API Anthropic (Claude Sonnet 4.6 ou Opus 4.7 selon complexité). La clé API est stockée côté serveur (Edge Function Supabase), jamais exposée au client.
- **PWA** : **prévu en phase 2, pas dans le MVP.** La phase 1 livre un site web classique (responsive mobile-first) déployé sur Vercel. La phase 2 ajoutera manifest.json, Service Worker, offline partiel et installabilité Android/iOS. L'architecture front doit être pensée dès la phase 1 pour faciliter cette bascule (pas de dépendance forte au runtime serveur, assets statiquement cacheables, routes propres). Je me suis déjà inspiré de mon projet antérieur `math-info-app-pwa` pour la résolution SW/manifest — à rejouer en phase 2.
- **Contraintes anti-triche** : aucune interaction clavier/souris hors de l'interface d'exercice ne doit pouvoir être exploitée (pas de copier-coller sur les questions, pas d'inspecteur accessible, temps de réponse limité).

Contraintes supplémentaires :
- **Mobile-first** : la majorité des élèves utilisent des smartphones — le site web doit déjà être pleinement utilisable sur mobile, même sans PWA.
- **Offline partiel** : reporté en phase 2 avec la PWA (Service Worker + cache stratégique).
- **Multilingue à terme** : français en priorité, arabe en seconde phase (RTL à prévoir dans l'architecture CSS).
- **Accessibilité** : contrastes WCAG AA, navigation clavier, compatibilité lecteur d'écran pour les énoncés textuels (les graphiques auront une description alternative).

## 6. Architecture de données (Supabase)

Schéma minimum à créer dans Supabase :

```sql
-- Graphe de compétences
create table chapters (
  id text primary key,           -- ex: "seconde-resolution-graphique"
  label text not null,
  level text not null,           -- "seconde", "troisieme", etc.
  subject text not null,         -- "maths", "nsi"
  program_reference text         -- ex: "BO 2019 - Fonctions"
);

create table competences (
  id text primary key,           -- ex: "C1", "P1"
  chapter_id text references chapters(id),
  label text not null,
  description text,
  level_offset int not null,     -- 0 = cible, -1, -2, -3
  course_markdown text           -- point de cours (null pour niveau 0)
);

create table prerequisites (
  competence_id text references competences(id),
  prerequisite_id text references competences(id),
  primary key (competence_id, prerequisite_id)
);

create table obstacles (
  id text primary key,           -- ex: "obs-A"
  chapter_id text references chapters(id),
  label text not null,
  description text not null
);

create table questions (
  id uuid primary key default gen_random_uuid(),
  competence_id text references competences(id),
  question_markdown text not null,
  graphic_spec jsonb,            -- spec du graphique si nécessaire (JSXGraph)
  difficulty int default 1       -- 1 à 3
);

create table choices (
  id uuid primary key default gen_random_uuid(),
  question_id uuid references questions(id) on delete cascade,
  text_markdown text not null,
  is_correct boolean not null default false,
  obstacle_id text references obstacles(id),  -- null si correcte
  explanation_markdown text
);

-- Suivi élève
create table students (
  id uuid primary key default auth.uid(),
  display_name text,
  class_code text,
  created_at timestamptz default now()
);

create table sessions (
  id uuid primary key default gen_random_uuid(),
  student_id uuid references students(id),
  chapter_id text references chapters(id),
  started_at timestamptz default now(),
  ended_at timestamptz,
  target_validated boolean
);

create table session_steps (
  id uuid primary key default gen_random_uuid(),
  session_id uuid references sessions(id) on delete cascade,
  competence_id text references competences(id),
  score numeric,
  validated boolean,
  obstacles_detected text[],     -- liste des obstacles déclenchés
  reasoning_profile text,        -- profil de raisonnement produit par l'agent
  agent_diagnosis jsonb,         -- sortie JSON complète du Rôle 1
  entered_at timestamptz default now()
);

-- Agent IA : prompts versionnés, appels journalisés, questions générées
create table agent_prompts (
  id uuid primary key default gen_random_uuid(),
  role text not null,            -- "diagnoser", "reformulator", "generator", "explainer"
  version int not null,
  system_prompt text not null,
  model text not null,           -- "claude-opus-4-7", "claude-sonnet-4-6", etc.
  is_active boolean default false,
  created_at timestamptz default now(),
  unique (role, version)
);

create table agent_calls (
  id uuid primary key default gen_random_uuid(),
  session_id uuid references sessions(id),
  role text not null,
  prompt_id uuid references agent_prompts(id),
  input_hash text not null,      -- pour cache et traçabilité
  input_jsonb jsonb,
  output_jsonb jsonb,
  tokens_in int,
  tokens_out int,
  latency_ms int,
  cost_usd numeric,
  status text,                   -- "ok", "validation_failed", "fallback"
  created_at timestamptz default now()
);

create table generated_questions (
  id uuid primary key default gen_random_uuid(),
  competence_id text references competences(id),
  obstacle_focus text references obstacles(id),
  difficulty int,
  input_hash text unique,        -- déduplication
  question_jsonb jsonb not null, -- énoncé + choices + explanations
  approved boolean default false,-- le prof peut valider avant diffusion massive
  created_at timestamptz default now()
);

create table agent_feedback (
  id uuid primary key default gen_random_uuid(),
  agent_call_id uuid references agent_calls(id),
  student_id uuid references students(id),
  flag_type text,                -- "inappropriate", "incorrect", "confusing"
  comment text,
  created_at timestamptz default now()
);

-- RLS : chaque élève ne voit que ses propres sessions/steps/feedback
alter table sessions enable row level security;
alter table session_steps enable row level security;
-- policies à créer : student_id = auth.uid()
```

**Note importante** : les tables `chapters`, `competences`, `prerequisites`, `obstacles`, `questions`, `choices` sont en lecture libre (pas de RLS). Seules les tables d'élèves (`students`, `sessions`, `session_steps`) ont RLS.

## 7. Algorithme du moteur de navigation

Le moteur est implémenté côté client (hooks React) mais **délègue les décisions clés à l'agent IA** (voir section 8). Pseudo-code :

```
function runSession(targetCompetenceId, student):
    stack = [targetCompetenceId]
    path = []
    reasoning_profile = null        # enrichi au fil de la session

    while stack not empty:
        current = top(stack)

        # Phase 1 — Point de cours (personnalisé par l'agent si prérequis)
        if current.level_offset < 0:
            course_text = current.course_markdown_reference
            if reasoning_profile is not null:
                course_text = agent_reformulate_course(          # Rôle 2
                    course_reference = course_text,
                    reasoning_profile = reasoning_profile,
                    obstacle = last_primary_obstacle
                )
            show_course(course_text)

        # Phase 2 — Diagnostic (questions statiques + éventuellement générées)
        questions = fetch_questions(current, already_seen=path_questions)
        if not enough_questions(questions):
            questions += agent_generate_questions(               # Rôle 3
                node = current,
                obstacle_focus = last_primary_obstacle,
                difficulty = adaptive_level
            )
        results = administer(questions)   # collecte réponses + explications agent post-erreur (Rôle 4)

        # Phase 3 — Diagnostic agent : c'est LUI qui décide la suite
        diagnosis = agent_diagnose(                              # Rôle 1
            node = current,
            answers = results,
            history = path,
            previous_profile = reasoning_profile
        )
        reasoning_profile = diagnosis.reasoning_profile

        save_step(session, current, diagnosis)
        path.append({node: current, diagnosis})

        if diagnosis.mastered:
            pop(stack)
            if stack empty:
                show_final_bilan(path, reasoning_profile)
                return
        else:
            next_prereq = diagnosis.recommended_next_node
            if next_prereq is null:
                # L'agent juge qu'il faut insister sur le nœud courant
                retry_with_reinforced_course(current, reasoning_profile)
            elif already_failed(next_prereq, path):
                # Protection anti-boucle
                escalate_to_teacher(student, current, reasoning_profile)
            else:
                push(stack, next_prereq)
```

Points critiques de cet algorithme :
- Le `reasoning_profile` se construit **cumulativement** au fil de la session. Plus l'élève avance, mieux l'agent le comprend.
- La décision de descente n'est **jamais un simple matching d'obstacle** : l'agent peut ignorer un obstacle superficiel, ou au contraire descendre de deux niveaux d'un coup s'il détecte une fragilité fondamentale.
- `escalate_to_teacher` remonte le cas dans l'interface prof quand l'agent n'arrive pas à débloquer l'élève — j'en ai besoin pour intervenir humainement.

## 8. Agent IA de remédiation — architecture

L'agent IA est présent **dès le MVP**, pas en phase 2. Il intervient à quatre moments précis du parcours élève. Toutes les interactions passent par des **Edge Functions Supabase** — la clé API Anthropic n'est jamais exposée au client.

### 8.1 Les quatre rôles de l'agent

**Rôle 1 — Analyste diagnostique** (après chaque batterie de questions)

En entrée : les réponses de l'élève à une batterie de 3 à 5 QCM d'un nœud donné, avec les obstacles étiquetés pour chaque distracteur choisi, plus éventuellement une réponse ouverte courte ("Explique en une phrase comment tu as trouvé cette solution").

En sortie (JSON strict) :
- `mastered`: bool — la compétence est-elle validée ?
- `primary_obstacle`: id d'obstacle dominant (ou null si pas de lacune claire)
- `secondary_obstacles`: liste d'obstacles secondaires
- `reasoning_profile`: texte court décrivant le type d'erreur récurrent ("l'élève confond systématiquement les axes", "l'élève applique une procédure mécanique sans sens")
- `recommended_next_node`: id du prérequis vers lequel descendre (ou null si remontée)
- `confidence`: float 0–1 sur la fiabilité du diagnostic

C'est l'agent qui décide de la descente, pas une règle `if/else` figée. Il peut décider de rester sur le même nœud si l'obstacle est superficiel, ou au contraire sauter un niveau si la lacune est manifestement profonde.

**Rôle 2 — Reformulateur de cours** (avant chaque point de cours)

En entrée : le cours de référence du nœud (stocké en base, rédigé par moi), plus le `reasoning_profile` de l'élève produit par le rôle 1.

En sortie : une reformulation du cours adaptée au profil d'erreur détecté. Exemple — si l'élève confond abscisse et ordonnée, la reformulation insiste sur le moyen mnémotechnique (abscisse → antécédent, A comme A) et ajoute un exemple contre-intuitif. Si l'élève applique des procédures mécaniques, la reformulation privilégie le sens géométrique.

Le cours de référence reste la base ; l'agent **l'adapte**, il ne le réinvente pas. Contrainte forte : ne pas introduire de notion hors-programme, ne pas contredire la rigueur mathématique.

**Rôle 3 — Générateur d'exercices ciblés** (quand la banque statique est épuisée ou insuffisante)

En entrée : id du nœud, `primary_obstacle` à travailler, niveau de difficulté, historique des questions déjà posées (pour éviter la répétition).

En sortie (JSON strict validé par schéma) :
- énoncé + éventuelle spécification de graphique (JSXGraph)
- 4 choix, dont 1 correct et 3 distracteurs étiquetés par obstacle
- explication pour chaque distracteur
- vérification interne de cohérence (la bonne réponse est bien unique, les distracteurs correspondent bien aux obstacles déclarés)

Les exercices générés sont mis en cache (table `generated_questions`) avec hash des paramètres, pour éviter de régénérer la même chose et pour constituer progressivement une banque.

**Rôle 4 — Explicateur post-erreur** (après chaque mauvaise réponse)

En entrée : la question, le choix incorrect de l'élève, l'obstacle associé, le profil de raisonnement de l'élève.

En sortie : une explication courte (3–5 phrases) qui **nomme l'obstacle** ("Tu as lu la valeur sur l'axe des ordonnées, alors qu'une solution d'équation est toujours une abscisse"), puis oriente vers le raisonnement correct sans donner directement la bonne réponse sur les exercices similaires à venir.

### 8.2 Choix des modèles

- **Rôle 1 (analyste diagnostique)** : `claude-opus-4-7` — c'est le point critique du système, la qualité du diagnostic conditionne tout le parcours. Coût justifié par la valeur ajoutée.
- **Rôle 2 (reformulateur)** : `claude-sonnet-4-6` — bon équilibre qualité/coût, suffit pour adapter un cours existant.
- **Rôle 3 (générateur)** : `claude-sonnet-4-6` avec `thinking` activé pour les questions complexes impliquant un graphique.
- **Rôle 4 (explicateur)** : `claude-haiku-4-5` — rapide, court, et suffisant pour une explication ciblée.

### 8.3 Prompts système des agents

Chaque rôle a son propre prompt système versionné en base (`table agent_prompts`). Ces prompts contiennent :
- le cadrage pédagogique (tutoiement, niveau lexical seconde, pas de jargon universitaire)
- le rappel du programme de référence (BO 2019, AEFE)
- les contraintes de sortie (JSON strict, schéma attendu)
- des exemples few-shot choisis
- l'interdiction de proposer des méthodes hors-programme (pas de dérivées en seconde, pas de discriminant avant la première, etc.)

**Les prompts système sont modifiables sans redéploiement** — un éditeur dans l'interface prof permet d'ajuster le comportement de l'agent si je détecte des dérives.

### 8.4 Garde-fous et observabilité

- **Validation de sortie** : tout JSON renvoyé par un agent passe par une validation `zod` avant d'être utilisé. Échec de validation = retry une fois, puis fallback sur contenu statique.
- **Journalisation** : chaque appel agent est loggé (table `agent_calls` : role, inputs hashés, outputs, latence, tokens, coût). Indispensable pour tracer les dérives et chiffrer le coût par élève/session.
- **Budget par session** : plafond configurable (par défaut : 50 000 tokens / session élève). Au-delà, l'agent bascule en mode dégradé (exercices statiques uniquement).
- **Safety pédagogique** : l'agent ne peut pas dire à un élève "tu es nul" ou formuler négativement. Prompt système bétonné là-dessus, plus filtre de post-traitement sur les mots-clés à proscrire.
- **Contrôle humain** : un bouton "signaler cette réponse" sur chaque explication agent côté élève, qui me remonte dans l'interface prof les cas problématiques.

### 8.5 Mode fallback sans IA

L'application doit rester **fonctionnelle même si l'API Anthropic est indisponible** :
- Rôle 1 : fallback sur un algorithme de matching simple (l'obstacle le plus fréquent parmi les réponses pointe vers le prérequis statiquement associé).
- Rôle 2 : affichage du cours de référence sans reformulation.
- Rôle 3 : tirage dans la banque statique uniquement.
- Rôle 4 : affichage de l'explication statique associée au distracteur choisi.

Ce mode dégradé ne doit pas bloquer l'élève, il doit juste perdre en personnalisation.

## 9. Contraintes et bonnes pratiques

**Sur le code** :
- TypeScript strict (`strict: true`).
- Pas de `any` sauf commentaire justificatif.
- Composants courts, séparation claire présentation / logique / données.
- Tests unitaires Vitest pour le moteur de navigation (c'est le cœur critique).
- Pas de librairies lourdes non justifiées (bundle size matters pour le mobile).

**Sur les points de cours et QCM** :
- Toujours en français.
- LaTeX via KaTeX pour toute formule (`$...$` ou `$$...$$`).
- Tutoiement systématique dans les énoncés et explications (usage scolaire français).
- Pas de jargon inutile : un élève de seconde moyenne doit comprendre l'énoncé.
- Les explications après erreur doivent **nommer l'obstacle** ("Tu as confondu abscisse et ordonnée") et non juste donner la bonne réponse.

**Sur la relation avec moi** :
- Tu me demandes validation **avant chaque étape importante** (ne code pas un chapitre entier sans me montrer le graphe d'abord).
- Tu me poses des questions si un point didactique est ambigu (plutôt que de deviner).
- Tu me rappelles les décisions de design que j'ai déjà prises plutôt que les re-poser.
- Tu signales les endroits où mes instructions sont incohérentes avec ce qu'on a décidé avant.

## 10. Livrables attendus pour le chapitre pilote

Pour démarrer, je veux dans l'ordre :

1. **Setup du projet** : Vite + React + TS + Supabase client + KaTeX + Tailwind. **Site web standard (responsive mobile-first).** La bascule en PWA (manifest + SW + offline) est une étape ultérieure — voir livrable 12.
2. **Migration Supabase** : création des tables ci-dessus (y compris les tables agent), policies RLS, seed data vide.
3. **Import du graphe pilote** : le chapitre "Résolution graphique d'équations et inéquations seconde" avec les 13 compétences, dépendances, et 7 obstacles.
4. **QCM statiques du chapitre pilote** : 3 à 5 questions par compétence, avec distracteurs étiquetés (banque de secours pour le mode fallback).
5. **Points de cours de référence** : pour les 9 nœuds de niveaux −1, −2, −3 (base de travail pour le reformulateur).
6. **Edge Functions des 4 rôles agent** : `agent-diagnose`, `agent-reformulate`, `agent-generate`, `agent-explain`. Chacune avec son prompt système versionné, validation `zod` des sorties, journalisation, fallback.
7. **Moteur de navigation** : implémentation de l'algorithme section 7, avec tests unitaires (mocks des appels agent).
8. **Tests d'intégration agent** : un jeu de scénarios types (élève parfait, élève avec obstacle A, élève avec lacune profonde niveau −3, etc.) pour valider que l'agent prend les bonnes décisions. Ces tests tournent contre l'API réelle en CI avec budget plafonné.
9. **UI élève** : écran d'accueil, écran diagnostic, écran cours (avec reformulation agent), écran bilan avec explication du profil de raisonnement, écran parcours final.
10. **UI prof** : visualisation des parcours élèves, statistiques agrégées sur les obstacles déclenchés, **éditeur de prompts agent** (modifier + tester + versionner), **modération des questions générées** (approuver avant diffusion large), consultation des `agent_feedback`.
11. **Dashboard coûts** : suivi des tokens consommés par élève et par session, alerte si dérive.
12. **Bascule PWA (phase 2)** : ajout du manifest.json, Service Worker avec stratégies de cache (network-first pour l'API, cache-first pour les assets), offline partiel des cours et exercices déjà consultés, installabilité Android/iOS, icônes multi-résolutions, écran offline. À traiter après stabilisation du MVP web.

Chaque livrable fait l'objet d'une demande de validation avant passage au suivant.

## 11. Ressources et références

- **Programme officiel seconde** : BO spécial n°1 du 22 janvier 2019 — Arrêté du 17 janvier 2019.
- **Réseau AEFE** : appliquer les programmes français avec attention aux spécificités locales (calendriers, calibrage des évaluations).
- **Références didactiques** : IREM, Eduscol, publications sur les obstacles en lecture graphique.
- **Projet antérieur** : math-info-app-pwa (déployé sur Vercel, base Supabase). S'inspirer de l'architecture PWA résolue sur ce projet, ne pas la recommencer.

---

*Fin du prompt. Démarrer par l'étape 1 des livrables (setup du projet) et demander validation avant de passer à la migration Supabase.*
