# Agentic AI - Vue.js Landing Page

A responsive landing page about Agentic AI, built with Vue.js and Vite.
This project is part of the Holberton School "Front-end Frameworks" module.
It rebuilds the React landing page of the previous project with Vue.js.

## Live demo

https://davidlengelle.github.io/holbertonschool-agentic_ai/front_end-frameworks/vue/

## Tech stack

| Tool | Role |
|---|---|
| [Vite](https://vite.dev/) | Development server and build tool |
| [Vue.js 3](https://vuejs.org/) | Builds the page with components |
| [Tailwind CSS v4](https://tailwindcss.com/) | Styles the page with utility classes |
| [Lucide Vue Next](https://lucide.dev/) | Icons as Vue components |
| [Bootstrap Icons](https://icons.getbootstrap.com/) | Icon font |
| [ESLint](https://eslint.org/) | Checks the code for errors |
| [gh-pages](https://www.npmjs.com/package/gh-pages) | Publishes the site on GitHub Pages |

## Project structure

```
vue/
├── public/
│   └── favicon.svg       # Browser tab icon
├── src/
│   ├── App.vue           # Main component, assembles the page
│   ├── global.css        # Global styles, loads Tailwind
│   └── main.js           # Entry point, mounts App
├── eslint.config.js      # ESLint rules
├── index.html            # The single HTML page
├── package.json          # Dependencies and scripts
└── vite.config.js        # Vite settings
```

## Getting started

Requirements: Node.js and npm.

```bash
git clone git@github.com:DavidLengelle/holbertonschool-agentic_ai.git
cd holbertonschool-agentic_ai/front_end-frameworks/vue
npm install
npm run dev
```

Then open http://localhost:3000 in your browser.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server on port 3000 |
| `npm run lint` | Checks the code with ESLint |
| `npm run fix` | Fixes the ESLint errors that can be fixed automatically |
| `npm run build` | Builds the site into the `dist/` folder |
| `npm run preview` | Serves the `dist/` folder to test the build |
| `npm run deploy` | Builds the site and publishes it on GitHub Pages |

## Configuration

The `vite.config.js` file sets:

- `base: "./"`: relative paths, so the site works in a sub-folder on GitHub Pages.
- `server.port: 3000`: the development server uses port 3000.
- `server.host: "0.0.0.0"`: the server accepts connections from other devices, not only from this computer.

## Deployment

`npm run deploy` builds the site, then sends the `dist/` folder to the
`gh-pages` branch, inside the `front_end-frameworks/vue` folder.
