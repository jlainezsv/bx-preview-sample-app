# Studio Board

Studio Board is a standalone BoxLang and ColdBox mockup for a fictional design studio. It uses local JSON content and browser state only; it has no database, external API, authentication, or bxPreview dependency.

## Requirements

- BoxLang 1.10.0 or compatible, with the BoxLang `box` CLI and MiniServer installed
- Node.js 20 or later and npm

The application dependencies are pinned: ColdBox 8.3.0, Bootstrap 5.3.8, Alpine.js 3.17.6, Sass 1.109.0, Plus Jakarta Sans 5.3.1, and bxPlaywright 1.0.0-snapshot (development validation dependency). `box-lock.json` and `package-lock.json` record resolved versions.

## Run locally

```sh
box install
npm ci
npm run build:assets
box server start
```

CommandBox serves the application from `public/` at <http://127.0.0.1:8091>; this is configured in the root `server.json`. For stylesheet development, run `npm run watch:css` in another terminal. To stop the server, use `box server stop`.

## Routes

- `/` redirects to `/dashboard`
- `/dashboard` project overview and calculated indicators
- `/projects` searchable, filterable project directory
- `/projects/:id` project overview and task board
- `/healthcheck` MiniServer health response

Project task changes are held in Alpine.js browser memory and reset on reload. The project detail tabs are addressable with `#tasks`.

## Browser validation

Install the project dependencies above, then run the bxPlaywright checks using the installed module and the instructions in `docs/validation/README.md`. Save screenshots and a results report in `docs/validation/`. The app must be running at `http://127.0.0.1:8091` first.

## Content and structure

Fictional people, projects, tasks and activity live in `content/`. BoxLang MVC code is under `app/`; SCSS sources are under `resources/scss/`; compiled local assets are under `public/includes/`.
