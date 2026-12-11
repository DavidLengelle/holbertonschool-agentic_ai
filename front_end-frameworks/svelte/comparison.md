[French version below.](#version-française)

# React, Vue and Svelte: Migration Comparison

This document compares the Svelte version of the Agentic AI landing page (`front_end-frameworks/svelte`) with the React and Vue versions. The three projects have the same content, the same Tailwind classes and the same behavior. The React and Vue comparison is already in `vue/comparison.md`, so this document focuses on Svelte. Every example comes from the three projects.

## 1. Overall comparison

**Shared concepts.** The three projects build the page from the same component tree: `App` assembles `Header`, the five sections and `Footer`. In all three, a component receives props, keeps a local state, renders lists and conditions, and runs code when it appears in the page.

**Similarities.** Svelte often takes the simplest writing of the two others. The destructured props and the single braces come from React, while `class`, `for` and two-way binding come from Vue.

**Differences.** Svelte is a compiler: the `.svelte` files are turned into plain JavaScript at build time, so `svelte` is only a development dependency. Its own tools are the runes (`$props`, `$state`, `$derived`), the template blocks (`{#if}`, `{#each}`) and stricter HTML rules.

## 2. Svelte components

**React.** A component is a function that returns JSX, and several root elements need a fragment `<>...</>`.

**Vue.** A component is a `.vue` file with a `<script setup>` block and a `<template>` block.

**Svelte.** A component is a `.svelte` file with an optional `<script>` block, and the markup is written directly in the file.

```svelte
<script>
  let { children } = $props();
</script>

<p class="...">
  <span>{@render children()}</span>
</p>
```

**Similarities.** The three projects have the same components, imported and used as PascalCase tags. The parent writes `<SectionBadge>Insights</SectionBadge>` in the same way in all three.

**Differences.** There is no `<template>` in Svelte, which is the simplest form of the three and I find it practical. `BackgroundEffects.svelte` has no props, so it has no `<script>` at all, only its four `div` elements.

Svelte has no ESLint rule for multi-word names, so the components keep their React names (`Button`, `Header`, `Hero`). The capital letter is enough to tell `<Button>` from the HTML `<button>`.

The surprising point was the closing of tags. An HTML element such as `<i>`, `<div>` or `<textarea>` must be closed with its end tag, while a component such as `<BrainCircuit />` can close itself.

## 3. Templates and syntax

**React (JSX).** Values use single braces everywhere, but some HTML names change (`className`, `htmlFor`).

**Vue.** Values use double braces in the text and a colon in the attributes.

**Svelte.** Values use single braces everywhere, and the HTML names are kept. A block opens with `#`, continues with `:` and closes with `/`, and a special tag such as `{@render}` starts with `@`.

```svelte
<a {href} target="_blank" rel="noopener noreferrer" aria-label={label} class="...">
  <i class={iconClassName}></i>
</a>
```

**Similarities.** The three templates accept JavaScript expressions, and the Tailwind classes were copied without any change.

**Differences.** Conditional classes use a single attribute, `class={[...]}`, with the fixed classes first and then an object `{ class: condition }`. Vue needs two attributes, `class` and `:class`, for the same result.

```svelte
<h2
  class={[
    "max-w-4xl font-black tracking-tight leading-none",
    {
      "text-4xl md:text-5xl": size === "default",
      "text-5xl md:text-7xl": size === "large",
    },
  ]}
>
```

**Advantages.** The syntax is short and consistent. The shorthand `{href}` replaces `href={href}` when the attribute and the variable have the same name, and neither React nor Vue offers it. In `Footer`, Svelte keeps the space after the year, so the `{" "}` of React is not needed.

**Limits.** The symbols `#`, `:`, `/` and `@` are new and look alike at first. The strict HTML rules also give warnings for writings that React and Vue accept, such as `<div />`.

## 4. Props and data flow

**React.** Props are destructured in the function signature.

```jsx
export default function Button({ href, children, variant = "primary" }) {
```

**Vue.** Props are declared with `defineProps`, with a type, a `required` flag or a default value.

**Svelte.** Props are received with the rune `$props()`, with default values written as in React.

```js
let { href, children, variant = "primary" } = $props();
```

**Similarities.** Data flows from the parent to the child, and the child only reads its props. `<SectionTitle highlight="Agentic AI?" size="large">` is identical in the three projects.

**Differences.** The Svelte line is almost the React signature. There is no type to declare as in Vue, so a missing prop is not reported in the console as with `required: true`.

The nested content arrives in `children`, as in React, but it is a snippet. It is displayed with `{@render children()}` instead of `{children}` or `<slot />`.

To display an icon received as a prop, `FeatureCard` renames it with a capital letter (`icon: Icon`) and writes `<Icon class="size-5" />`, as in React. The `<component :is>` element of Vue is not needed.

## 5. State and reactivity

**React.** `useState` returns a value and a setter.

```jsx
const [insights, setInsights] = useState([]);
setInsights(data);
```

**Vue.** `ref` creates the state, which is changed through `.value`.

```js
const insights = ref([]);
insights.value = data;
```

**Svelte.** `$state` creates the state in a `let` variable, which is changed with a simple assignment.

```js
let insights = $state([]);
insights = data;
```

**Similarities.** The state stays local to the component in the three projects, with the same initial values. The page updates automatically when the state changes.

**Differences.** Svelte has no setter and no `.value`. `$state` also works with an object: in `Contact`, Svelte detects a change of `formData.name`, and `{ ...emptyForm }` makes a copy so that `emptyForm` is never modified.

`$derived` plays the role of `computed` in Vue, in a shorter form, without `() =>` and without `.value`.

```js
let isNameValid = $derived(formData.name.trim().length >= 2);
```

**Amount of code.** `Insights` has 40 lines in Svelte, 45 in React and 50 in Vue. `Contact` has 156, 166 and 177 lines. The `<script>` part of `Contact` is almost the same length in Vue and Svelte (58 and 59 lines), and both are shorter than the React logic (74 lines before the `return`).

**What it taught me about reactivity.** In Svelte, a reactive variable looks like an ordinary variable, and the `$` of the rune is the only sign. React shows reactivity with setters, Vue with `.value`, and Svelte hides it behind the compiler.

## 6. Rendering logic

**React.** Conditions use `&&` or the ternary, and lists use `.map()`.

**Vue.** Conditions use `v-if` and `v-else`, and lists use `v-for` on the repeated element.

**Svelte.** Conditions and lists are blocks that wrap the markup, as in `Insights`.

```svelte
{#if errorMessage}
  <p class="text-sm text-slate-500">
    {errorMessage}
  </p>
{:else}
  {#each insights as insight, index (insight.title)}
    <InsightCard {insight} {index} />
  {/each}
{/if}
```

**Similarities.** The conditions and the resulting HTML are the same in the three projects. The ternary of the submit button, `{isSending ? "Sending..." : "Send message"}`, is identical.

**Differences.** The key is written in parentheses at the end of the `{#each}`: `(stat.label)` in `Hero`, instead of `key={stat.label}` in React and `:key="stat.label"` in Vue. The index comes after the item, as in `insight, index`.

The block surrounds the repeated element, so the `<li>` of `About` keeps only its normal attributes. The blocks make the start and the end of a condition or a loop very visible, at the cost of a few more lines.

## 7. Lifecycle and side effects

**React.** `useEffect` with an empty array runs once, and it needs an inner `async` function, `loadInsights`.

**Vue.** `onMounted` runs once and accepts an `async` function directly.

**Svelte.** `onMount`, imported from `"svelte"`, runs once when the component appears in the page.

```js
onMount(async () => {
  try {
    const data = await getInsights();
    insights = data;
  } catch (error) {
    errorMessage = "Unable to load insights at the moment...";
    console.error(error);
  }
});
```

**Similarities.** The three versions load the insights once, with the same service, the same `try...catch` block and the same error message.

**Differences.** As in Vue, `onMount` accepts an `async` function directly, so the inner function of React is not needed. Svelte also has a rune for side effects, `$effect`, but this project did not need it.

## 8. Forms and events

**React.** Each field needs `value`, `onChange` and a `handleChange` function, and `handleSubmit` calls `event.preventDefault()`.

**Vue.** Each field uses `v-model` and `@input`, and the form uses `@submit.prevent`.

**Svelte.** Each field uses `bind:value` and `oninput`, as in `Contact`.

```svelte
<form onsubmit={handleSubmit} class="...">
  <input id="name" name="name" bind:value={formData.name} oninput={resetFeedback} ... />
```

**Similarities.** The fields, the validation rules, the disabled button, the feedback messages and the delays (1.5 seconds of sending, 9 seconds before the default message) are the same in the three projects.

**Differences.** `bind:value` is the `v-model` of Svelte: the field and the variable stay linked in both directions. In React, three pieces were needed; in Svelte, one line is enough, which I find practical. After sending, `formData = { ...emptyForm }` empties the three fields at once.

Events are written in lowercase, like HTML attributes: `onsubmit` and `oninput`, where React writes `onSubmit` and `onChange`. A click follows the same rule: `onclick` in Svelte, `onClick` in React and `@click` in Vue. Svelte has no `.prevent`, so `event.preventDefault()` is written in the function, as in React.

The label keeps the HTML `for` attribute instead of `htmlFor`, and the `textarea` is closed with `</textarea>`.

## 9. Project organization

**React.** Vite with `@vitejs/plugin-react`, and an entry point with `createRoot` and `StrictMode`.

**Vue.** Vite with `@vitejs/plugin-vue`, and an entry point with `createApp(App).mount("#app")`.

**Svelte.** Vite with `@sveltejs/vite-plugin-svelte`, ESLint with `eslint-plugin-svelte`, and an entry point with `mount`.

```js
mount(App, { target: document.getElementById("app") });
```

**Similarities.** The folder structure is identical: `data`, `services`, and `components` split into `ui`, `cards`, `sections` and `layout`. Tailwind CSS, Bootstrap Icons, the `vite.config.js` settings, the ESLint rules for quotes and semicolons, the two-space indentation and the `gh-pages` deployment are the same.

**Differences.**

- The data files and the service were copied unchanged, apart from the icon package: `@lucide/svelte`, with the same icon names.
- `svelte` is a development dependency, because it is a compiler.
- The component names follow React, because Svelte does not require multi-word names.
- Imports include the `.svelte` extension, as in `import Button from "../ui/Button.svelte";`.
- A `test` script, `npm run lint && npm run build`, checks the code and verifies that the project compiles.

## 10. AI-assisted migration

**Tool used.** Claude Code, an AI coding assistant, inside VS Code. It created the project, wrote the Svelte files, ran ESLint and the build, and compared the page with React. I reviewed every step, and I made every commit and the deployment myself.

**How the React and Vue versions helped.** React was the reference for the content and the behavior. Vue had already solved some problems: the copy of `emptyForm` and an `input` event instead of a watcher to reset the feedback message. Since Vue had already separated the markup from the logic, many blocks only needed a change of syntax.

**Method.**

- Setup first, with a temporary page and a block-by-block comparison with the Vue setup.
- One component at a time: data, services, UI components, cards, sections, layout, then `App`.
- For each file, the changed blocks in React, Vue and Svelte, then my observations in a personal notes file, which is the basis of this document.
- A commit after each group of files, then ESLint, the build and a visual comparison with React in a headless browser.

**What worked well.**

- ESLint and the build passed without any error at the end, so no code correction was needed.
- The Tailwind classes were copied unchanged, so the design did not drift.
- The comparison found the same 324 elements, with the same positions, sizes and text, on desktop (1280 pixels) and on mobile (375 pixels). The only difference is an extra `lucide-icon` class on the icons, with no visual effect.
- The contact form was tested in the browser, from validation to the return of the default message.

**What required review or correction.**

- Some of my first notes were incomplete: I first wrote that only an `@` was added for the icon package, and that `{@render}` retrieved HTML text. I rewrote them.
- I asked to see the blocks of the three frameworks even when a file did not change, and to write notes only for significant changes.
- Later, to save time, the assistant drafted the notes in my voice and I validated or corrected each of them. I rejected a version that was too formal and asked for a clearer example of the `{#each}` key.
- The React and Vue projects had no `test` script, so its content was a choice to validate.

**Effect of the project structure.** Small components with one role each could be converted and checked one by one. The data and service files, with no framework code, were copied unchanged. Going from the smallest components to `App` meant that each file only used components already migrated.

## 11. Professional perspective

**Adapting to a new framework.** After React and Vue, Svelte was faster to learn, because the concepts were the same. Learning it mostly meant finding where each known concept is written.

**Why architecture matters more than syntax.** The syntax changed in every file, but the structure, the data and the component tree did not. This is what made the migration predictable: a well-organized project can change framework without being redesigned.

**How AI reduces the barrier between frameworks.** The assistant translated the syntax quickly and showed the three versions side by side. A new framework becomes a list of differences to understand, instead of a full documentation to read first.

**Why reading, testing, debugging and validating remain necessary.** Code that compiles is not always correct, and a correct syntax does not guarantee the same behavior. The notes had to be checked, the choices validated, and the form and the rendering tested. I remain responsible for the code, so I must be able to explain every line.

# Version française

Ce document compare la version Svelte de la landing page sur l'IA agentique (`front_end-frameworks/svelte`) avec les versions React et Vue. Les trois projets ont le même contenu, les mêmes classes Tailwind et le même comportement. La comparaison entre React et Vue se trouve déjà dans `vue/comparison.md`, donc ce document se concentre sur Svelte. Chaque exemple vient des trois projets.

## 1. Comparaison générale

**Notions communes.** Les trois projets construisent la page à partir du même arbre de composants : `App` assemble `Header`, les cinq sections et `Footer`. Dans les trois, un composant reçoit des props, garde un état local, affiche des listes et des conditions, et lance du code quand il apparaît dans la page.

**Points communs.** Svelte reprend souvent l'écriture la plus simple des deux autres. Les props déstructurées et les accolades simples viennent de React, alors que `class`, `for` et la liaison dans les deux sens viennent de Vue.

**Différences.** Svelte est un compilateur : les fichiers `.svelte` sont transformés en JavaScript simple au moment du build, donc `svelte` n'est qu'une dépendance de développement. Ses outils propres sont les runes (`$props`, `$state`, `$derived`), les blocs du template (`{#if}`, `{#each}`) et des règles HTML plus strictes.

## 2. Les composants Svelte

**React.** Un composant est une fonction qui renvoie du JSX, et plusieurs éléments racines ont besoin d'un fragment `<>...</>`.

**Vue.** Un composant est un fichier `.vue` avec un bloc `<script setup>` et un bloc `<template>`.

**Svelte.** Un composant est un fichier `.svelte` avec un bloc `<script>` facultatif, et le balisage s'écrit directement dans le fichier.

```svelte
<script>
  let { children } = $props();
</script>

<p class="...">
  <span>{@render children()}</span>
</p>
```

**Points communs.** Les trois projets ont les mêmes composants, importés puis utilisés comme des balises en PascalCase. Le parent écrit `<SectionBadge>Insights</SectionBadge>` de la même façon dans les trois.

**Différences.** Il n'y a pas de `<template>` en Svelte : c'est la forme la plus simple des trois, et je la trouve pratique. `BackgroundEffects.svelte` n'a pas de props, donc il n'a pas de `<script>` du tout, seulement ses quatre `div`.

Svelte n'a pas de règle ESLint sur les noms en deux mots, donc les composants gardent leurs noms React (`Button`, `Header`, `Hero`). La majuscule suffit pour distinguer `<Button>` de la balise HTML `<button>`.

Le point surprenant a été la fermeture des balises. Un élément HTML comme `<i>`, `<div>` ou `<textarea>` doit être fermé avec sa balise de fin, alors qu'un composant comme `<BrainCircuit />` peut se fermer seul.

## 3. Templates et syntaxe

**React (JSX).** Les valeurs utilisent des accolades simples partout, mais certains noms HTML changent (`className`, `htmlFor`).

**Vue.** Les valeurs utilisent des doubles accolades dans le texte et deux-points dans les attributs.

**Svelte.** Les valeurs utilisent des accolades simples partout, et les noms HTML sont gardés. Un bloc s'ouvre avec `#`, continue avec `:` et se ferme avec `/`, et une balise spéciale comme `{@render}` commence par `@`.

```svelte
<a {href} target="_blank" rel="noopener noreferrer" aria-label={label} class="...">
  <i class={iconClassName}></i>
</a>
```

**Points communs.** Les trois templates acceptent des expressions JavaScript, et les classes Tailwind ont été copiées sans changement.

**Différences.** Les classes conditionnelles utilisent un seul attribut, `class={[...]}`, avec d'abord les classes fixes puis un objet `{ classe: condition }`. Vue a besoin de deux attributs, `class` et `:class`, pour le même résultat.

```svelte
<h2
  class={[
    "max-w-4xl font-black tracking-tight leading-none",
    {
      "text-4xl md:text-5xl": size === "default",
      "text-5xl md:text-7xl": size === "large",
    },
  ]}
>
```

**Avantages.** La syntaxe est courte et cohérente. Le raccourci `{href}` remplace `href={href}` quand l'attribut et la variable ont le même nom, et ni React ni Vue ne l'offrent. Dans `Footer`, Svelte garde l'espace après l'année, donc le `{" "}` de React n'est pas nécessaire.

**Limites.** Les symboles `#`, `:`, `/` et `@` sont nouveaux et se ressemblent au début. Les règles HTML strictes donnent aussi des avertissements pour des écritures que React et Vue acceptent, comme `<div />`.

## 4. Props et flux de données

**React.** Les props sont déstructurées dans la signature de la fonction.

```jsx
export default function Button({ href, children, variant = "primary" }) {
```

**Vue.** Les props sont déclarées avec `defineProps`, avec un type, un indicateur `required` ou une valeur par défaut.

**Svelte.** Les props sont reçues avec la rune `$props()`, et les valeurs par défaut s'écrivent comme en React.

```js
let { href, children, variant = "primary" } = $props();
```

**Points communs.** Les données vont du parent vers l'enfant, et l'enfant ne fait que lire ses props. `<SectionTitle highlight="Agentic AI?" size="large">` est identique dans les trois projets.

**Différences.** La ligne Svelte est presque la signature React. Il n'y a pas de type à déclarer comme en Vue, donc une prop manquante n'est pas signalée dans la console comme avec `required: true`.

Le contenu imbriqué arrive dans `children`, comme en React, mais c'est un snippet. Il s'affiche avec `{@render children()}` au lieu de `{children}` ou de `<slot />`.

Pour afficher une icône reçue en prop, `FeatureCard` la renomme avec une majuscule (`icon: Icon`) et écrit `<Icon class="size-5" />`, comme en React. L'élément `<component :is>` de Vue n'est pas nécessaire.

## 5. État et réactivité

**React.** `useState` renvoie une valeur et un setter.

```jsx
const [insights, setInsights] = useState([]);
setInsights(data);
```

**Vue.** `ref` crée l'état, qui se modifie avec `.value`.

```js
const insights = ref([]);
insights.value = data;
```

**Svelte.** `$state` crée l'état dans une variable `let`, qui se modifie par une simple affectation.

```js
let insights = $state([]);
insights = data;
```

**Points communs.** L'état reste local au composant dans les trois projets, avec les mêmes valeurs de départ. La page se met à jour toute seule quand l'état change.

**Différences.** Svelte n'a ni setter ni `.value`. `$state` marche aussi avec un objet : dans `Contact`, Svelte voit quand `formData.name` change, et `{ ...emptyForm }` fait une copie pour que `emptyForm` ne soit jamais modifié.

`$derived` joue le rôle de `computed` en Vue, en plus court, sans `() =>` et sans `.value`.

```js
let isNameValid = $derived(formData.name.trim().length >= 2);
```

**Quantité de code.** `Insights` fait 40 lignes en Svelte, 45 en React et 50 en Vue. `Contact` fait 156, 166 et 177 lignes. La partie `<script>` de `Contact` a presque la même longueur en Vue et en Svelte (58 et 59 lignes), et les deux sont plus courtes que la logique React (74 lignes avant le `return`).

**Ce que cela m'a appris sur la réactivité.** En Svelte, une variable réactive ressemble à une variable normale, et le `$` de la rune est le seul signe. React montre la réactivité avec les setters, Vue avec `.value`, et Svelte la cache derrière le compilateur.

## 6. Logique de rendu

**React.** Les conditions utilisent `&&` ou le ternaire, et les listes utilisent `.map()`.

**Vue.** Les conditions utilisent `v-if` et `v-else`, et les listes utilisent `v-for` sur l'élément répété.

**Svelte.** Les conditions et les listes sont des blocs qui entourent le balisage, comme dans `Insights`.

```svelte
{#if errorMessage}
  <p class="text-sm text-slate-500">
    {errorMessage}
  </p>
{:else}
  {#each insights as insight, index (insight.title)}
    <InsightCard {insight} {index} />
  {/each}
{/if}
```

**Points communs.** Les conditions et le HTML obtenu sont les mêmes dans les trois projets. Le ternaire du bouton d'envoi, `{isSending ? "Sending..." : "Send message"}`, est identique.

**Différences.** La clé s'écrit entre parenthèses à la fin du `{#each}` : `(stat.label)` dans `Hero`, au lieu de `key={stat.label}` en React et `:key="stat.label"` en Vue. L'index vient après l'élément, comme dans `insight, index`.

Le bloc entoure l'élément répété, donc le `<li>` de `About` ne garde que ses attributs normaux. Les blocs rendent bien visibles le début et la fin d'une condition ou d'une boucle, au prix de quelques lignes de plus.

## 7. Cycle de vie et effets de bord

**React.** `useEffect` avec un tableau vide s'exécute une fois, et il a besoin d'une fonction `async` interne, `loadInsights`.

**Vue.** `onMounted` s'exécute une fois et accepte directement une fonction `async`.

**Svelte.** `onMount`, importé de `"svelte"`, s'exécute une fois quand le composant apparaît dans la page.

```js
onMount(async () => {
  try {
    const data = await getInsights();
    insights = data;
  } catch (error) {
    errorMessage = "Unable to load insights at the moment...";
    console.error(error);
  }
});
```

**Points communs.** Les trois versions chargent les insights une seule fois, avec le même service, le même bloc `try...catch` et le même message d'erreur.

**Différences.** Comme en Vue, `onMount` accepte directement une fonction `async`, donc la fonction interne de React n'est pas nécessaire. Svelte a aussi une rune pour les effets de bord, `$effect`, mais ce projet n'en a pas eu besoin.

## 8. Formulaires et événements

**React.** Chaque champ a besoin de `value`, `onChange` et d'une fonction `handleChange`, et `handleSubmit` appelle `event.preventDefault()`.

**Vue.** Chaque champ utilise `v-model` et `@input`, et le formulaire utilise `@submit.prevent`.

**Svelte.** Chaque champ utilise `bind:value` et `oninput`, comme dans `Contact`.

```svelte
<form onsubmit={handleSubmit} class="...">
  <input id="name" name="name" bind:value={formData.name} oninput={resetFeedback} ... />
```

**Points communs.** Les champs, les règles de validation, le bouton désactivé, les messages de retour et les délais (1,5 seconde d'envoi, 9 secondes avant le message par défaut) sont les mêmes dans les trois projets.

**Différences.** `bind:value` est le `v-model` de Svelte : le champ et la variable restent liés dans les deux sens. En React, il fallait trois morceaux ; en Svelte, une seule ligne suffit, et je trouve ça pratique. Après l'envoi, `formData = { ...emptyForm }` vide les trois champs d'un coup.

Les événements s'écrivent en minuscules, comme des attributs HTML : `onsubmit` et `oninput`, là où React écrit `onSubmit` et `onChange`. Un clic suit la même règle : `onclick` en Svelte, `onClick` en React et `@click` en Vue. Svelte n'a pas de `.prevent`, donc `event.preventDefault()` s'écrit dans la fonction, comme en React.

Le label garde l'attribut HTML `for` au lieu de `htmlFor`, et le `textarea` se ferme avec `</textarea>`.

## 9. Organisation du projet

**React.** Vite avec `@vitejs/plugin-react`, et un point d'entrée avec `createRoot` et `StrictMode`.

**Vue.** Vite avec `@vitejs/plugin-vue`, et un point d'entrée avec `createApp(App).mount("#app")`.

**Svelte.** Vite avec `@sveltejs/vite-plugin-svelte`, ESLint avec `eslint-plugin-svelte`, et un point d'entrée avec `mount`.

```js
mount(App, { target: document.getElementById("app") });
```

**Points communs.** La structure des dossiers est identique : `data`, `services`, et `components` divisé en `ui`, `cards`, `sections` et `layout`. Tailwind CSS, Bootstrap Icons, les réglages de `vite.config.js`, les règles ESLint sur les guillemets et les points-virgules, l'indentation à deux espaces et le déploiement avec `gh-pages` sont les mêmes.

**Différences.**

- Les fichiers de données et le service ont été copiés sans changement, sauf le paquet d'icônes : `@lucide/svelte`, avec les mêmes noms d'icônes.
- `svelte` est une dépendance de développement, parce que c'est un compilateur.
- Les noms des composants suivent React, parce que Svelte n'impose pas de noms en deux mots.
- Les imports gardent l'extension `.svelte`, comme dans `import Button from "../ui/Button.svelte";`.
- Un script `test`, `npm run lint && npm run build`, vérifie le code puis vérifie que le projet compile.

## 10. La migration assistée par l'IA

**Outil utilisé.** Claude Code, un assistant de code IA, dans VS Code. Il a créé le projet, écrit les fichiers Svelte, lancé ESLint et le build, et comparé la page avec React. J'ai relu chaque étape, et j'ai fait moi-même chaque commit et le déploiement.

**Comment les versions React et Vue ont aidé.** React a servi de référence pour le contenu et le comportement. Vue avait déjà résolu certains problèmes : la copie de `emptyForm` et un événement `input` au lieu d'un watcher pour remettre le message de retour. Comme Vue avait déjà séparé le balisage de la logique, beaucoup de blocs n'avaient besoin que d'un changement de syntaxe.

**Méthode.**

- D'abord le setup, avec une page temporaire et une comparaison bloc par bloc avec le setup Vue.
- Un composant à la fois : data, services, composants UI, cards, sections, layout, puis `App`.
- Pour chaque fichier, les blocs modifiés en React, Vue et Svelte, puis mes observations dans un fichier de notes personnel, qui est la base de ce document.
- Un commit après chaque groupe de fichiers, puis ESLint, le build et une comparaison visuelle avec React dans un navigateur headless.

**Ce qui a bien marché.**

- ESLint et le build sont passés sans aucune erreur à la fin, donc aucune correction de code n'a été nécessaire.
- Les classes Tailwind ont été copiées sans changement, donc le design n'a pas bougé.
- La comparaison a trouvé les mêmes 324 éléments, avec les mêmes positions, tailles et textes, sur ordinateur (1280 pixels) et sur mobile (375 pixels). La seule différence est une classe `lucide-icon` en plus sur les icônes, sans effet visuel.
- Le formulaire de contact a été testé dans le navigateur, de la validation jusqu'au retour du message par défaut.

**Ce qui a demandé une relecture ou une correction.**

- Certaines de mes premières notes étaient incomplètes : j'avais d'abord écrit qu'on ajoutait seulement un `@` pour le paquet d'icônes, et que `{@render}` récupérait du texte HTML. Je les ai réécrites.
- J'ai demandé à voir les blocs des trois frameworks même quand un fichier ne changeait pas, et à n'écrire des notes que pour les changements importants.
- Plus tard, pour gagner du temps, l'assistant a rédigé les notes avec mes mots et j'ai validé ou corrigé chacune d'elles. J'ai refusé une version trop formelle et demandé un exemple plus clair de la clé du `{#each}`.
- Les projets React et Vue n'avaient pas de script `test`, donc son contenu était un choix à valider.

**Effet de la structure du projet.** Des petits composants avec un seul rôle ont pu être convertis et vérifiés un par un. Les fichiers de données et le service, sans code de framework, ont été copiés sans changement. Aller des plus petits composants jusqu'à `App` a fait que chaque fichier n'utilisait que des composants déjà migrés.

## 11. Point de vue professionnel

**S'adapter à un nouveau framework.** Après React et Vue, Svelte a été plus rapide à apprendre, parce que les notions étaient les mêmes. L'apprendre a surtout consisté à trouver où s'écrit chaque notion déjà connue.

**Pourquoi l'architecture compte plus que la syntaxe.** La syntaxe a changé dans chaque fichier, mais la structure, les données et l'arbre de composants n'ont pas changé. C'est ce qui a rendu la migration prévisible : un projet bien organisé peut changer de framework sans être repensé.

**Comment l'IA réduit la barrière entre les frameworks.** L'assistant a traduit la syntaxe rapidement et a montré les trois versions côte à côte. Un nouveau framework devient une liste de différences à comprendre, au lieu d'une documentation complète à lire avant de commencer.

**Pourquoi il faut quand même lire, tester, déboguer et valider.** Un code qui compile n'est pas toujours correct, et une syntaxe correcte ne garantit pas le même comportement. Il a fallu vérifier les notes, valider les choix, et tester le formulaire et le rendu. Je reste responsable du code, donc je dois pouvoir expliquer chaque ligne.
