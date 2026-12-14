# Spyglass UI

Angular frontend for the [Spyglass API](https://github.com/pampon22/spyglass-api).
It displays savings goals and lets you add, edit, and delete them. The UI is a
single dashboard, not a multi-page router application.

## Run locally

1. Install the Node.js version in [`.nvmrc`](.nvmrc).
2. Start the companion API using its README. The local UI expects it to serve
   `http://localhost:8080/goal/`.
3. In this repository, run:

   ```sh
   npm ci
   npm start
   ```

4. Open `http://localhost:4200/`. If the page loads but has no goals, check
   that the API is running and that its allowed origins include this UI origin
   when using separate ports.

## Architecture

```mermaid
flowchart TD
    Browser["Browser: Angular dashboard"] --> Table["GoalsView: Material table, filter, sort, paging"]
    Table --> Dialog["AddGoal: create/edit dialog"]
    Browser --> Chart["PieChart: ApexCharts demo"]
    Table --> Client["APIService: Angular HttpClient"]
    Dialog --> Client
    Client --> API["Spyglass API: /goal/ and /goal/{id}"]
    API --> Data["Database configured by the API"]
```

- `src/app/components/` contains the dashboard, dialogs, and chart.
- `src/app/services/api-service.service.ts` centralizes HTTP calls. The table
  loads goals on mount and refreshes once per second while mounted.
- `src/app/models/goal.model.ts` describes the UI's goal payload. It uses
  `description`, `amount_needed`, `amount_saved`, `complete_by`, and
  `image_URL`. The API does not persist the image field. Returned records
  include `id`; an update sends the same ID in the path and request body.
- The client calls `GET` and `POST /goal/`, and `GET`, `PUT`, and
  `DELETE /goal/{id}`.

## Production configuration

Run `npm run build` and serve the static files under `dist/spy-glass-ui/`.
The production build calls `/goal/` on the same origin as the frontend.
Configure the host or reverse proxy to forward `/goal/*` to the API **before**
applying any static-site fallback. There is no hosted API address in this
repository. For a deliberate separate-origin setup, set the public base URL
(with a trailing slash) in `src/environments/environment.prod.ts` before
building, and configure CORS on the API. Do not place credentials in an Angular
environment file: anything built into the browser bundle is public.

## Checks and limitations

```sh
npm run build
npm test -- --watch=false
```

ApexCharts is loaded separately from the initial bundle. The initial bundle
currently exceeds the 500 kB warning threshold but stays below the 1.1 MB
build limit.

The test runner is Vitest; tests mock HTTP and do not require the API or a
database. There is no end-to-end test suite. The donut chart still displays
sample labels and values. The backend has no pie endpoint, so the UI does not
request one. The API does not implement authentication; do not expose
a deployment with personal data without appropriate access controls. No
production hosting environment is configured or exercised here.
