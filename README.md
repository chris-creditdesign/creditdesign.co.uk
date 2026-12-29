# Credit Design

Chris Ryan’s portfolio uses Svelte 5, SvelteKit 3 and mdsvex.

## Node.js version

This project uses Node.js 24 LTS because Storybook 11’s server-side documentation generator consistently failed with `ERR_WORKER_OUT_OF_MEMORY` on Node.js 26.15.1 on the development VM. If you use nvm, run `nvm install` to select the version in `.nvmrc` before installing dependencies.

Revisit this decision when upgrading Storybook or Node.js. Before changing `.nvmrc`, run `npm run build-storybook` with the proposed Node.js version and [verify that it generates component documentation](#storybook-component-documentation).

## Local development

```sh
npm ci
npx playwright install chromium
npm run dev
```

SvelteKit and mdsvex are configured in `vite.config.ts`. The `#lib` import prefix maps to `src/lib` through `package.json`.

## Verification

- `npm run check` checks Svelte and TypeScript.
- `npm run lint` checks formatting and ESLint rules.
- `npm test` runs Vitest, including Storybook interactions in Chromium.
- `npm run build` creates the Netlify production build. Use `npm run preview` to serve it locally.
- `npm run build-storybook` builds the component library in `storybook-static`. Use `npm run storybook` for interactive development.

## Storybook component documentation

To check the generator without switching your default Node.js version, run the following from the project root after installing dependencies. Replace `24.24.0` with the version you want to test.

```sh
npx --yes --package=node@24.24.0 npm run build-storybook
node -p "require('./storybook-static/services/core/docgen/lib-videobutton.json').components['lib-videobutton'].argTypes.paused"
```

The generated metadata should describe a boolean control with a default value of `true`.
