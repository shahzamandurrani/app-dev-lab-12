# Lab 12: Portfolio Manager

Shahzaman Durrani · BSSE23011 · SE411L

A React and Material UI portfolio extended from Lab 11 with a project manager,
academic history and Redux Saga persistence. See `lab12.pdf` for the manual and
`COMPONENTS.pdf` for the component reference.

## Run

Requires Node.js 20 or later.

```sh
npm install
npm run dev
```

Open http://localhost:5173. Use **Manage portfolio** to add projects and qualifications.
Projects support an optional JPG, PNG, WEBP or GIF image up to 10 MB, resized before
storage. Leave a qualification's end year blank to display **Present**.

## Verify

```sh
npm test
npm run build
```

The supplied shared tests cover the required routes and basic form, image and saving
behavior. For the manual demonstration:

1. Open the portfolio and select **Manage portfolio**.
2. Add a project with an image, then add a qualification in **Academic History**.
3. Select **View portfolio** and find the new project and qualification.
4. Reload the page to check that both entries and the image remain.
5. At a phone width, open the manager sidebar with its menu button and switch pages.

## Structure

- `/`: original Lab 11 portfolio plus an Education section, reading the Redux store.
- `/manage/projects`: validated project form, image preview and project cards.
- `/manage/education`: validated qualification form and a timeline sorted by start year.
- `src/store/portfolioSlice.js`: entries and action creators; IDs generated in prepare callbacks.
- `src/store/sagas.js`: loads valid saved lists once and saves both lists after each addition.
- `src/store/storage.js`: the given storage adapter, using the key `portfolio.data`.

The starter's `App.jsx`, `main.jsx`, `Layout.jsx`, `store.js`, `storage.js` and
`utils/image.js` are unchanged. The manuals, shared tests, source, used portfolio
assets and package configuration are retained; unused starter placeholders and
unreferenced Lab 11 images have been removed.
