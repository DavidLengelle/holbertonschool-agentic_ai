[French version below.](#version-française)

# React and Vue: Migration Comparison

This document compares the React and Vue versions of the same landing page about Agentic AI. The React project (`front_end-frameworks/react`) was migrated to Vue 3 (`front_end-frameworks/vue`) with the same content, the same Tailwind classes and the same behavior. Each part covers React, Vue, their similarities and their differences, with an example taken from the two projects.

## 1. Components

**React.** A component is a JavaScript function that returns JSX, so the logic and the markup live in the same function. Nested content arrives in the `children` prop, and several sibling elements must be wrapped in a fragment `<>...</>`, as in `App.jsx` and `BackgroundEffects.jsx`.

```jsx
export default function SectionBadge({ children }) {
    return (
        <p className="...">
            <span>{children}</span>
        </p>
    );
}
```

**Vue.** A component is a `.vue` file with a `<script setup>` block for the logic and a `<template>` block for the markup. Nested content is displayed where `<slot />` is placed, and a template accepts several root elements without any wrapper.

```vue
<template>
  <p class="...">
    <span><slot /></span>
  </p>
</template>
```

**Similarities.** Both projects have the same component tree, and the components are imported and used as PascalCase tags. The parent passes nested content the same way in both, for example `<SectionBadge>Insights</SectionBadge>`.

**Differences.** React mixes the logic and the JSX in one function, while Vue separates them into two blocks of the same file. I found this separation clearer. In React, `children` must be destructured and then placed in the JSX. In Vue, there is nothing to declare: everything the parent writes between the tags goes into the slot. Finally, the Vue project keeps the ESLint rule `vue/multi-word-component-names`, so `Button` became `BaseButton`, `Header` became `TheHeader` and the sections became `HeroSection`, `AboutSection` and so on. This makes the names longer to write, but it avoids any confusion with HTML tags such as `<button>` or `<header>`.

## 2. Templates

**React (JSX).** JSX is JavaScript that looks like HTML. Every value is inserted with single braces, in the text and in the attributes. Some HTML names change (`className`, `htmlFor`), empty elements need a closing slash, and line breaks are removed, so the footer needs `{" "}` after the year.

```jsx
<img src={insight.image} alt={insight.title} />
<h3>{insight.title}</h3>
```

**Vue.** A template is HTML extended with directives. Text uses double braces, and an attribute that receives a JavaScript value starts with a colon. HTML names are kept, empty elements are written without a slash, and spaces behave as in HTML.

```vue
<img :src="insight.image" :alt="insight.title">
<h3>{{ insight.title }}</h3>
```

**Similarities.** Both describe the interface declaratively and accept JavaScript expressions: the ternary `isSending ? "Sending..." : "Send message"` is identical in both projects. The Tailwind classes were copied without any change.

**Differences.** The advantage of JSX is that it is plain JavaScript, with only one syntax for values. Its drawback is that it moves away from HTML. The advantage of Vue is that it stays close to HTML: I found the chained classes clearer and easier to read, the directives keep everything in the template, and keeping the spaces as in HTML simplifies things. Its drawback is having two syntaxes: single braces become double braces in the text but a colon in the attributes, so I had to be careful not to confuse them. I also find the colon of `:href` less clear, and a mistake can easily happen, because without it Vue passes the literal text instead of the value. Finally, I prefer the closing slash of React on `<img />`: it shows that the tag is closed on purpose. The Vue convention imposes the opposite, but personally I prefer to close my tags to avoid errors.

## 3. Props

**React.** Props are the parameter of the component function. They are destructured in the signature, with default values written with `=`. No type or required prop is declared, so a missing prop is simply `undefined`.

```jsx
export default function Button({ href, children, variant = "primary" }) {
```

**Vue.** Props are declared with `defineProps` in `<script setup>`, with a type, a `required` flag or a default value. The parent writes the names in kebab-case, for example `:icon-class-name="socialLink.iconClassName"`.

```js
defineProps({
  href: { type: String, required: true },
  variant: { type: String, default: "primary" },
});
```

**Similarities.** The props have the same names and default values in both projects. Data flows from the parent to the child, and the child only reads its props.

**Differences.** I like declaring the props in `<script setup>`: it is clearer and well separated from the template. With `required: true`, Vue shows a warning in the console during development when a prop is missing. This is practical and reassuring, because a forgotten prop is noticed immediately. The kebab-case names on the parent side are only a different writing convention, nothing more.

## 4. State management

**React.** `useState` returns a value and a setter, and the state only changes through the setter. Derived values such as the form validation are plain constants, computed again on every render.

```jsx
const [isSending, setIsSending] = useState(false);
const isNameValid = formData.name.trim().length >= 2;
setIsSending(true);
```

**Vue.** `ref` creates the state, and `computed` creates derived values that are recalculated only when their data changes. In the script, a ref is read and changed through `.value`, but `.value` is not written in the template.

```js
const isSending = ref(false);
const isNameValid = computed(() => formData.value.name.trim().length >= 2);
isSending.value = true;
```

**Similarities.** In both projects, the state stays local to the component that uses it, and no global store was needed. The initial values and validation rules are the same, and the interface updates automatically.

**Differences.** Writing the state in Vue is much simpler and more readable for me. In React, I must go through `setFormData` and copy the object with `...previousData`. In Vue, I modify `formData.value` directly. It is shorter, but it is less visible where the state changes. For derived values, `computed` is longer to write, but recalculating only when `formData` changes is a more coherent principle.

## 5. Lifecycle

**React.** The insights are loaded once after the first render with `useEffect` and an empty dependency array. The function given to `useEffect` cannot be `async`, so an inner function is declared and then called.

```jsx
useEffect(() => {
    async function loadInsights() { ... }
    loadInsights();
}, []);
```

**Vue.** `onMounted` runs once, after the component is inserted in the page, and it accepts an `async` function directly.

```js
onMounted(async () => {
  ...
});
```

**Similarities.** Both versions load the data after the component is displayed, with the same service, the same `try...catch` block and the same error message.

**Differences.** The name `onMounted` is self-explanatory: you cannot get it wrong. In React, I cannot put `async` directly on `useEffect`, so I have to create `loadInsights` inside and call it. In Vue, `onMounted(async () => ...)` works directly. The code is shorter and reads as a single block.

## 6. Conditional rendering

**React.** React uses JavaScript operators such as `&&` and the ternary. Conditional classes are built as strings with `if` and `+=` before the `return`.

```jsx
{errorMessage && <p>{errorMessage}</p>}
{!errorMessage && insights.map(...)}
```

**Vue.** Vue uses the `v-if` and `v-else` directives, and `<template v-else>` groups the cards without adding an element. Conditional classes use an object, such as `:class="{ 'sm:col-span-2': index === 0 }"`.

```vue
<p v-if="errorMessage">{{ errorMessage }}</p>
<template v-else>...</template>
```

**Similarities.** The conditions and the resulting HTML are the same. In both frameworks, an element whose condition is false is absent from the page, not just hidden.

**Differences.** React has no special syntax, so the condition is written twice, with `errorMessage &&` and `!errorMessage &&`, while `v-else` avoids that. The fact that the Vue template groups everything is very practical. For the classes, the simplicity of the Vue template suits me better: an object in `:class` replaces the variable and the `if` statements. I just have to pay attention to the colon.

## 7. Dynamic rendering

**React.** Lists are rendered with `map` inside braces, with a `key` on each item. To display an icon received as a prop, `FeatureCard.jsx` renames it with a capital letter (`icon: Icon`), because JSX treats a lowercase tag as HTML.

```jsx
{stats.map((stat) => (
    <StatCard key={stat.label} value={stat.value} label={stat.label} />
))}
```

**Vue.** Lists are rendered with `v-for` on the repeated element itself, with `:key`. The icon is displayed with the built-in element `<component :is="icon" />`.

```vue
<StatCard
  v-for="stat in stats"
  :key="stat.label"
  :value="stat.value"
  :label="stat.label"
/>
```

**Similarities.** The data arrays and the keys (`title` or `label`) are the same, and the icons are stored the same way in the data files, for example `icon: Bot`.

**Differences.** I find `v-for`, `v-if` and the other Vue directives much more expressive and practical. For the icon, declaring the variable is much clearer and more readable in Vue, and the `<component>` tag makes things very clear, without the renaming trick of React.

## 8. Forms

**React.** Each field is controlled with `value` and `onChange`, and one `handleChange` function updates the right property with the `name` attribute and resets the feedback message.

```jsx
<label htmlFor="name">Full name</label>
<input id="name" name="name" value={formData.name} onChange={handleChange} />
```

**Vue.** `v-model` binds each field to the state in both directions. The data is created with a copy, `ref({ ...emptyForm })`, because `v-model` writes directly into the object and would otherwise modify `emptyForm` itself.

```vue
<label for="name">Full name</label>
<input id="name" v-model="formData.name" name="name" @input="resetFeedback">
```

**Similarities.** The fields, the validation rules, the disabled button, the feedback messages and the delays (1.5 seconds of sending, 9 seconds before the default message) are the same.

**Differences.** `v-model` is simple and logical: it replaces `value`, `onChange` and the whole `handleChange` function. A `watch` on `formData` could look like the natural way to reset the feedback, but it would also fire when the form is emptied after sending and erase the success message, so `@input` keeps the exact React behavior. For the attributes, Vue keeps the HTML names and a colon is enough to make any of them dynamic, which is smart. Naming it `htmlFor` in React is smart too, because it shows that it takes over the HTML `for` attribute.

## 9. Events

**React.** Events are camelCase props such as `onSubmit`. The handler receives the event object and must cancel the page reload itself.

```jsx
async function handleSubmit(event) {
    event.preventDefault();
    ...
}
<form onSubmit={handleSubmit}>
```

**Vue.** Events are listened to with `@`, the short form of `v-on`, and the `.prevent` modifier cancels the page reload, so the handler no longer needs the event.

```vue
<form @submit.prevent="handleSubmit">
```

**Similarities.** The handlers are ordinary functions declared in the component, and the sending flow is the same in both projects.

**Differences.** The writing is simpler and faster in Vue, which I find better. The `.prevent` modifier removes `event.preventDefault()`, so the function only contains the logic of the form. The text fields also use the native event name `input` in Vue, while React calls it `onChange`.

## 10. Project organization

**React.** Vite with `@vitejs/plugin-react`, `.jsx` files with one-word names, ESLint with the `react-hooks` and `react-refresh` plugins, and four-space indentation. The entry point needs `react-dom` and `StrictMode`.

```jsx
createRoot(document.getElementById("root")).render(
    <StrictMode>
        <App />
    </StrictMode>,
);
```

**Vue.** Vite with `@vitejs/plugin-vue`, `.vue` files with names of at least two words, ESLint with `eslint-plugin-vue`, and two-space indentation. The entry point fits on one line.

```js
createApp(App).mount("#app");
```

**Similarities.** The folder structure is identical: `data`, `services`, and `components` split into `ui`, `cards`, `sections` and `layout`. The data and service files are the same apart from the icon import. Both projects use Tailwind CSS, Bootstrap Icons, the same ESLint rules for quotes and semicolons, and the same deployment script with `gh-pages`.

**Differences.** For the icons, only the package name changes, from `lucide-react` to `lucide-vue-next`. The entry point is a single line in Vue: the framework always tries to simplify things. The base indentation is two spaces instead of four.

## 11. AI-assisted migration

**Tools used.** Claude Code, an AI coding assistant, inside VS Code. It wrote the Vue files, ran ESLint and the build, and compared the rendered pages. I reviewed every file and made every commit myself.

**Method.**

- Order: data and services, UI components, cards, sections, then layout and `App`.
- First file by file, then four packages, with ESLint and the build after each one.
- For each new notion (D1 to D17), a React snippet and a Vue snippet, then my own observations in a personal notes file, which is the basis of this document.

**What worked well.**

- Mechanical conversions were fast and accurate: `class`, double braces, `v-for`, `v-if`, `defineProps`.
- The Tailwind classes were copied unchanged, so the design did not drift.
- A comparison in headless Chrome showed the same HTML and identical screenshots, apart from tiny icon differences.
- Working by packages was faster than file by file, and seeing only the new notions forced me to understand each one before moving on.

**What required manual corrections.**

- The assistant first disabled the ESLint rule on multi-word names. I decided to keep it and the components were renamed.
- My notes on D2 (double braces in the text) and D13 (`htmlFor` stands for `for`) were incomplete, and I rewrote them.
- The contact form needed `@input` instead of a `watch`, and a copy of `emptyForm`, to keep the React behavior.
- `lucide-vue-next` 1.0.0 is deprecated on npm in favor of `@lucide/vue`, but it was kept because the requirements name it. This explains the small icon differences with `lucide-react` 1.85.

**Lessons learned.**

- The assistant is fast on syntax but sometimes takes the shortest path, so its choices must be checked.
- A correct syntax does not guarantee the same behavior, so the result must be tested.
- Writing my own notes is what made me learn Vue and explain every line of the project.

# Version française

Ce document compare les versions React et Vue de la même landing page consacrée à l'IA agentique. Le projet React (`front_end-frameworks/react`) a été migré vers Vue 3 (`front_end-frameworks/vue`) avec le même contenu, les mêmes classes Tailwind et le même comportement. Chaque partie présente React, Vue, leurs points communs et leurs différences, avec un exemple tiré des deux projets.

## 1. Les composants

**React.** Un composant est une fonction JavaScript qui renvoie du JSX : la logique et le balisage sont dans la même fonction. Le contenu imbriqué arrive dans la prop `children`, et plusieurs éléments frères doivent être entourés d'un fragment `<>...</>`, comme dans `App.jsx` et `BackgroundEffects.jsx`.

```jsx
export default function SectionBadge({ children }) {
    return (
        <p className="...">
            <span>{children}</span>
        </p>
    );
}
```

**Vue.** Un composant est un fichier `.vue` avec un bloc `<script setup>` pour la logique et un bloc `<template>` pour le balisage. Le contenu imbriqué s'affiche à l'endroit de `<slot />`, et un template accepte plusieurs éléments racines sans rien autour.

```vue
<template>
  <p class="...">
    <span><slot /></span>
  </p>
</template>
```

**Points communs.** Les deux projets ont le même arbre de composants, et les composants sont importés puis utilisés comme des balises en PascalCase. Le parent transmet le contenu imbriqué de la même façon, par exemple `<SectionBadge>Insights</SectionBadge>`.

**Différences.** React mélange la logique et le JSX dans une fonction, alors que Vue les sépare en deux blocs du même fichier. J'ai trouvé cette séparation plus claire. En React, `children` doit être déstructuré puis placé dans le JSX. En Vue, il n'y a rien à déclarer : tout ce que le parent écrit entre les balises va dans le slot. Enfin, le projet Vue garde la règle ESLint `vue/multi-word-component-names`, donc `Button` est devenu `BaseButton`, `Header` est devenu `TheHeader` et les sections sont devenues `HeroSection`, `AboutSection`, etc. Les noms sont plus longs à écrire, mais cela évite toute confusion avec les balises HTML comme `<button>` ou `<header>`.

## 2. Les templates

**React (JSX).** Le JSX est du JavaScript qui ressemble à du HTML. Chaque valeur est insérée avec des accolades simples, dans le texte comme dans les attributs. Certains noms HTML changent (`className`, `htmlFor`), les éléments vides ont besoin d'une barre oblique de fermeture, et les retours à la ligne sont supprimés, donc le pied de page a besoin de `{" "}` après l'année.

```jsx
<img src={insight.image} alt={insight.title} />
<h3>{insight.title}</h3>
```

**Vue.** Un template est du HTML enrichi de directives. Le texte utilise des doubles accolades, et un attribut qui reçoit une valeur JavaScript commence par deux points. Les noms HTML sont conservés, les éléments vides s'écrivent sans barre oblique, et les espaces se comportent comme en HTML.

```vue
<img :src="insight.image" :alt="insight.title">
<h3>{{ insight.title }}</h3>
```

**Points communs.** Les deux décrivent l'interface de façon déclarative et acceptent des expressions JavaScript : le ternaire `isSending ? "Sending..." : "Send message"` est identique dans les deux projets. Les classes Tailwind ont été copiées sans aucun changement.

**Différences.** L'avantage du JSX est d'être du JavaScript pur, avec une seule syntaxe pour les valeurs. Son inconvénient est qu'il s'éloigne du HTML. L'avantage de Vue est de rester proche du HTML : j'ai trouvé les classes enchaînées plus claires et plus lisibles, les directives gardent tout dans le template, et la conservation des espaces comme en HTML simplifie les choses. Son inconvénient est d'avoir deux syntaxes : les accolades simples deviennent des doubles accolades dans le texte mais deux points dans les attributs, donc j'ai dû faire attention à ne pas les confondre. Je trouve aussi les deux points de `:href` moins clairs, et une erreur peut facilement arriver, car sans eux Vue transmet le texte littéral au lieu de la valeur. Enfin, je préfère la barre oblique de fermeture de React sur `<img />` : elle montre que la balise est fermée volontairement. La convention de Vue impose l'inverse, mais personnellement je préfère fermer mes balises pour éviter les erreurs.

## 3. Les props

**React.** Les props sont le paramètre de la fonction du composant. Elles sont déstructurées dans la signature, avec des valeurs par défaut écrites avec `=`. Aucun type ni prop obligatoire n'est déclaré, donc une prop manquante vaut simplement `undefined`.

```jsx
export default function Button({ href, children, variant = "primary" }) {
```

**Vue.** Les props sont déclarées avec `defineProps` dans `<script setup>`, avec un type, une option `required` ou une valeur par défaut. Le parent écrit les noms en kebab-case, par exemple `:icon-class-name="socialLink.iconClassName"`.

```js
defineProps({
  href: { type: String, required: true },
  variant: { type: String, default: "primary" },
});
```

**Points communs.** Les props ont les mêmes noms et les mêmes valeurs par défaut dans les deux projets. Les données circulent du parent vers l'enfant, et l'enfant ne fait que lire ses props.

**Différences.** J'aime déclarer les props dans `<script setup>` : c'est plus clair et bien séparé du template. Avec `required: true`, Vue affiche un avertissement dans la console pendant le développement quand une prop manque. C'est pratique et rassurant, car une prop oubliée est repérée tout de suite. Les noms en kebab-case côté parent ne sont qu'une convention d'écriture différente, rien de plus.

## 4. La gestion de l'état

**React.** `useState` renvoie une valeur et une fonction de mise à jour, et l'état ne change que par cette fonction. Les valeurs dérivées, comme la validation du formulaire, sont de simples constantes recalculées à chaque rendu.

```jsx
const [isSending, setIsSending] = useState(false);
const isNameValid = formData.name.trim().length >= 2;
setIsSending(true);
```

**Vue.** `ref` crée l'état, et `computed` crée des valeurs dérivées recalculées seulement quand leurs données changent. Dans le script, une ref se lit et se modifie avec `.value`, mais on n'écrit pas `.value` dans le template.

```js
const isSending = ref(false);
const isNameValid = computed(() => formData.value.name.trim().length >= 2);
isSending.value = true;
```

**Points communs.** Dans les deux projets, l'état reste local au composant qui l'utilise, et aucun store global n'a été nécessaire. Les valeurs initiales et les règles de validation sont les mêmes, et l'interface se met à jour automatiquement.

**Différences.** L'écriture de l'état en Vue est pour moi bien plus simple et lisible. En React, je dois passer par `setFormData` et recopier l'objet avec `...previousData`. En Vue, je modifie `formData.value` directement. C'est plus court, mais on voit moins bien à quel endroit l'état change. Pour les valeurs dérivées, `computed` est plus long à écrire, mais le principe de recalculer seulement quand `formData` change est plus cohérent.

## 5. Le cycle de vie

**React.** Les insights sont chargés une fois après le premier rendu, avec `useEffect` et un tableau de dépendances vide. La fonction donnée à `useEffect` ne peut pas être `async`, donc une fonction interne est déclarée puis appelée.

```jsx
useEffect(() => {
    async function loadInsights() { ... }
    loadInsights();
}, []);
```

**Vue.** `onMounted` s'exécute une fois, après l'insertion du composant dans la page, et accepte directement une fonction `async`.

```js
onMounted(async () => {
  ...
});
```

**Points communs.** Les deux versions chargent les données après l'affichage du composant, avec le même service, le même bloc `try...catch` et le même message d'erreur.

**Différences.** Le nom `onMounted` est parlant : on ne peut pas se tromper. En React, je ne peux pas mettre `async` directement sur `useEffect`, donc je dois créer `loadInsights` à l'intérieur et l'appeler. En Vue, `onMounted(async () => ...)` fonctionne directement. Le code est plus court et se lit d'un seul bloc.

## 6. Le rendu conditionnel

**React.** React utilise les opérateurs JavaScript comme `&&` et le ternaire. Les classes conditionnelles sont construites comme des chaînes avec `if` et `+=` avant le `return`.

```jsx
{errorMessage && <p>{errorMessage}</p>}
{!errorMessage && insights.map(...)}
```

**Vue.** Vue utilise les directives `v-if` et `v-else`, et `<template v-else>` regroupe les cartes sans ajouter d'élément. Les classes conditionnelles utilisent un objet, comme `:class="{ 'sm:col-span-2': index === 0 }"`.

```vue
<p v-if="errorMessage">{{ errorMessage }}</p>
<template v-else>...</template>
```

**Points communs.** Les conditions et le HTML obtenu sont les mêmes. Dans les deux frameworks, un élément dont la condition est fausse est absent de la page, et pas seulement caché.

**Différences.** React n'a pas de syntaxe spéciale, donc la condition s'écrit deux fois, avec `errorMessage &&` et `!errorMessage &&`, alors que `v-else` l'évite. Le fait que le template Vue regroupe tout est très pratique. Pour les classes, la simplicité du template Vue me convient mieux : un objet dans `:class` remplace la variable et les `if`. Je dois juste faire attention aux deux points.

## 7. Le rendu dynamique

**React.** Les listes sont affichées avec `map` entre accolades, avec une `key` sur chaque élément. Pour afficher une icône reçue en prop, `FeatureCard.jsx` la renomme avec une majuscule (`icon: Icon`), car le JSX traite une balise en minuscules comme du HTML.

```jsx
{stats.map((stat) => (
    <StatCard key={stat.label} value={stat.value} label={stat.label} />
))}
```

**Vue.** Les listes sont affichées avec `v-for` sur l'élément répété lui-même, avec `:key`. L'icône est affichée avec l'élément intégré `<component :is="icon" />`.

```vue
<StatCard
  v-for="stat in stats"
  :key="stat.label"
  :value="stat.value"
  :label="stat.label"
/>
```

**Points communs.** Les tableaux de données et les clés (`title` ou `label`) sont les mêmes, et les icônes sont stockées de la même façon dans les fichiers de données, par exemple `icon: Bot`.

**Différences.** Je trouve `v-for`, `v-if` et les autres directives de Vue bien plus parlants et pratiques. Pour l'icône, la déclaration de la variable est bien plus claire et lisible en Vue, et la balise `<component>` rend les choses très claires, sans l'astuce de renommage de React.

## 8. Les formulaires

**React.** Chaque champ est contrôlé avec `value` et `onChange`, et une seule fonction `handleChange` met à jour la bonne propriété grâce à l'attribut `name` et réinitialise le message de retour.

```jsx
<label htmlFor="name">Full name</label>
<input id="name" name="name" value={formData.name} onChange={handleChange} />
```

**Vue.** `v-model` relie chaque champ à l'état dans les deux sens. Les données sont créées avec une copie, `ref({ ...emptyForm })`, car `v-model` écrit directement dans l'objet et modifierait sinon `emptyForm` lui-même.

```vue
<label for="name">Full name</label>
<input id="name" v-model="formData.name" name="name" @input="resetFeedback">
```

**Points communs.** Les champs, les règles de validation, le bouton désactivé, les messages de retour et les délais (1,5 seconde d'envoi, 9 secondes avant le message par défaut) sont les mêmes.

**Différences.** `v-model` est simple et logique : il remplace `value`, `onChange` et toute la fonction `handleChange`. Un `watch` sur `formData` pourrait sembler être la façon naturelle de réinitialiser le message, mais il se déclencherait aussi quand le formulaire est vidé après l'envoi et effacerait le message de succès, donc `@input` garde exactement le comportement de React. Pour les attributs, Vue garde les noms HTML et deux points suffisent pour rendre n'importe lequel dynamique, ce qui est malin. Le nom `htmlFor` de React est malin aussi, car il montre qu'il reprend l'attribut HTML `for`.

## 9. Les événements

**React.** Les événements sont des props en camelCase comme `onSubmit`. Le gestionnaire reçoit l'objet événement et doit annuler lui-même le rechargement de la page.

```jsx
async function handleSubmit(event) {
    event.preventDefault();
    ...
}
<form onSubmit={handleSubmit}>
```

**Vue.** Les événements s'écoutent avec `@`, la forme courte de `v-on`, et le modificateur `.prevent` annule le rechargement de la page, donc le gestionnaire n'a plus besoin de l'événement.

```vue
<form @submit.prevent="handleSubmit">
```

**Points communs.** Les gestionnaires sont des fonctions ordinaires déclarées dans le composant, et le déroulement de l'envoi est le même dans les deux projets.

**Différences.** L'écriture est plus simple et plus rapide en Vue, ce que je trouve mieux. Le modificateur `.prevent` retire `event.preventDefault()`, donc la fonction ne contient plus que la logique du formulaire. Les champs texte utilisent aussi le nom natif de l'événement, `input`, en Vue, alors que React l'appelle `onChange`.

## 10. L'organisation du projet

**React.** Vite avec `@vitejs/plugin-react`, des fichiers `.jsx` aux noms d'un seul mot, ESLint avec les plugins `react-hooks` et `react-refresh`, et une indentation de quatre espaces. Le point d'entrée a besoin de `react-dom` et de `StrictMode`.

```jsx
createRoot(document.getElementById("root")).render(
    <StrictMode>
        <App />
    </StrictMode>,
);
```

**Vue.** Vite avec `@vitejs/plugin-vue`, des fichiers `.vue` aux noms d'au moins deux mots, ESLint avec `eslint-plugin-vue`, et une indentation de deux espaces. Le point d'entrée tient sur une ligne.

```js
createApp(App).mount("#app");
```

**Points communs.** L'arborescence est identique : `data`, `services`, et `components` divisé en `ui`, `cards`, `sections` et `layout`. Les fichiers de données et de service sont les mêmes, à part l'import des icônes. Les deux projets utilisent Tailwind CSS, Bootstrap Icons, les mêmes règles ESLint pour les guillemets et les points-virgules, et le même script de déploiement avec `gh-pages`.

**Différences.** Pour les icônes, seul le nom du paquet change, de `lucide-react` à `lucide-vue-next`. Le point d'entrée tient en une seule ligne en Vue : le framework cherche toujours à simplifier les choses. L'indentation de base est de deux espaces au lieu de quatre.

## 11. La migration assistée par l'IA

**Outils utilisés.** Claude Code, un assistant de programmation basé sur l'IA, dans VS Code. Il a écrit les fichiers Vue, lancé ESLint et le build, et comparé les pages affichées. J'ai relu chaque fichier et fait moi-même chaque commit.

**Méthode.**

- Ordre : données et services, composants d'interface, cartes, sections, puis mise en page et `App`.
- D'abord fichier par fichier, puis quatre paquets, avec ESLint et le build après chacun.
- Pour chaque nouvelle notion (D1 à D17), un extrait React et un extrait Vue, puis mes propres observations dans un fichier de notes personnel, qui sert de base à ce document.

**Ce qui a bien fonctionné.**

- Les conversions mécaniques ont été rapides et exactes : `class`, doubles accolades, `v-for`, `v-if`, `defineProps`.
- Les classes Tailwind ont été copiées sans changement, donc le design n'a pas dérivé.
- Une comparaison dans Chrome en mode headless a montré le même HTML et des captures identiques, à part de minuscules différences d'icônes.
- Travailler par paquets a été plus rapide que fichier par fichier, et ne voir que les nouvelles notions m'a obligé à comprendre chacune avant de continuer.

**Ce qui a demandé des corrections manuelles.**

- L'assistant a d'abord désactivé la règle ESLint sur les noms en plusieurs mots. J'ai décidé de la garder et les composants ont été renommés.
- Mes notes sur D2 (doubles accolades dans le texte) et D13 (`htmlFor` correspond à `for`) étaient incomplètes, et je les ai réécrites.
- Le formulaire de contact a demandé `@input` au lieu d'un `watch`, et une copie de `emptyForm`, pour garder le comportement de React.
- `lucide-vue-next` 1.0.0 est marqué obsolète sur npm au profit de `@lucide/vue`, mais il a été gardé car les consignes le nomment. Cela explique les petites différences d'icônes avec `lucide-react` 1.85.

**Leçons apprises.**

- L'assistant est rapide sur la syntaxe mais prend parfois le chemin le plus court, donc ses choix doivent être vérifiés.
- Une syntaxe correcte ne garantit pas le même comportement, donc le résultat doit être testé.
- Écrire mes propres notes est ce qui m'a fait apprendre Vue et ce qui me permet d'expliquer chaque ligne du projet.
