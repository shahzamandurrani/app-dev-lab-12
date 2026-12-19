// ---- shared harness (pasted at the top of both suites) ----------------------
import React from 'react';
import { render, screen, fireEvent, cleanup, within } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeAll, beforeEach, describe, expect, test } from 'vitest';

// Every module is found by its FILE NAME anywhere under src/, so a student who
// tidies src/ into folders does not lose marks. Loaded lazily, inside helpers.
const modules = import.meta.glob('../src/**/*.{js,jsx}');
const sources = import.meta.glob('../src/**/*.{js,jsx}', { query: '?raw', import: 'default' });
const base = (k) => k.split('/').pop().replace(/\.(jsx?)$/, '');
const keyOf = (name, table) => Object.keys(table).find((k) => base(k) === name);
async function load(name) {
  const k = keyOf(name, modules);
  if (!k) throw new Error(`src/${name}.jsx (or .js) not found`);
  return modules[k]();
}
async function source(name) {
  const k = keyOf(name, sources);
  return k ? sources[k]() : '';
}
// Each student's data/portfolio.js is their own, so counts are measured from it.
async function seed() {
  const d = await load('portfolio');
  return { p: d.projects.length, e: d.education.length };
}
// The count readout shows exactly n (so "14 projects" does not pass for 4).
const countIs = (testId, n) => expect(textOf(testId)).toMatch(new RegExp(`(^|\\D)${n}(\\D|$)`));
const missing = (names) => names.filter((n) => !keyOf(n, modules));

beforeAll(() => {
  // jsdom has no layout engine: report a desktop-width screen, stub scrolling.
  window.matchMedia = (q) => ({
    matches: /min-width/.test(q), media: q, onchange: null,
    addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {}, dispatchEvent() { return false; },
  });
  window.scrollTo = () => {};
  Element.prototype.scrollIntoView = () => {};
  // jsdom has no canvas and never loads images. Fake both, so an upload that
  // shrinks the picture through a canvas (as in Lab 11) finishes here too.
  HTMLCanvasElement.prototype.getContext = () => ({ fillRect() {}, drawImage() {}, fillStyle: '' });
  HTMLCanvasElement.prototype.toDataURL = () => 'data:image/jpeg;base64,c2hydW5r';
  window.Image = class {
    set src(v) { this._src = v; this.width = 1600; this.height = 1000; setTimeout(() => this.onload && this.onload()); }
    get src() { return this._src; }
  };
});
beforeEach(() => localStorage.clear());
afterEach(() => cleanup());

// Renders App inside a FRESH store and a MemoryRouter at `path`.
async function renderApp(path = '/') {
  const App = (await load('App')).default;
  const { makeStore } = await load('store');
  const store = makeStore();
  await render(
    <Provider store={store}>
      <MemoryRouter initialEntries={[path]}>
        <App />
      </MemoryRouter>
    </Provider>,
  );
  return store;
}

const type = (testId, value) => fireEvent.change(screen.getByTestId(testId), { target: { value } });
const textOf = (testId) => screen.getByTestId(testId).textContent;
const savedData = () => JSON.parse(localStorage.getItem('portfolio.data') || 'null');

async function addProject({ title = 'Weather Wise', description = 'Seven-day forecast app.', tech = 'React, MUI', github = 'https://github.com/x/weather', live = '' } = {}) {
  type('project-title', title);
  type('project-description', description);
  type('project-tech', tech);
  type('project-github', github);
  type('project-live', live);
  fireEvent.click(screen.getByTestId('add-project'));
}
const pngFile = () => new File([new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10])], 'shot.png', { type: 'image/png' });
const pickImage = (file = pngFile()) => fireEvent.change(screen.getByTestId('project-image'), { target: { files: [file] } });

async function addEducation({ degree = 'MPhil Data Science', institute = 'NUST, Islamabad', start = '2027', end = '', score = '' } = {}) {
  type('education-degree', degree);
  type('education-institute', institute);
  type('education-start', start);
  type('education-end', end);
  type('education-score', score);
  fireEvent.click(screen.getByTestId('add-education'));
}
// ---- end harness ------------------------------------------------------------

// Lab 12 — Portfolio Manager: SHARED suite (ships to students).
// Run with: npm test

const FILES = ['App', 'main', 'store', 'portfolioSlice', 'sagas', 'storage', 'Layout', 'PortfolioPage', 'ProjectsPage', 'EducationPage', 'NavBar', 'portfolio'];

test('environment: testing library is installed', () => {
  expect(typeof render).toBe('function');
});

describe('Q0 files', () => {
  test('every required file exists under src/', () => {
    expect(missing(FILES)).toEqual([]);
  });
});

describe('Q1 landing page, Manage button and sidebar', () => {
  test('/ is the landing page, with no sidebar', async () => {
    await renderApp('/');
    expect(screen.getByTestId('landing-name')).toBeTruthy();
    expect(screen.queryByTestId('nav-projects')).toBeNull();
  });

  test('the landing page has a Manage portfolio button that opens the project form', async () => {
    await renderApp('/');
    fireEvent.click(screen.getByTestId('open-manager'));
    expect(await screen.findByTestId('project-form')).toBeTruthy();
  });

  test('the manager sidebar has Projects, Academic History and a link back to the portfolio', async () => {
    await renderApp('/manage/projects');
    expect(textOf('nav-projects')).toContain('Projects');
    expect(textOf('nav-education')).toContain('Academic History');
    expect(textOf('nav-portfolio')).toMatch(/portfolio/i);
  });

  test('clicking Academic History opens the education form', async () => {
    await renderApp('/manage/projects');
    fireEvent.click(screen.getByTestId('nav-education'));
    expect(screen.getByTestId('education-form')).toBeTruthy();
  });

  test('the current page link is marked aria-current="page"', async () => {
    await renderApp('/manage/projects');
    expect(screen.getByTestId('nav-projects').getAttribute('aria-current')).toBe('page');
  });

  test('the portfolio link goes back to the landing page', async () => {
    await renderApp('/manage/education');
    fireEvent.click(screen.getByTestId('nav-portfolio'));
    expect(screen.getByTestId('landing-name')).toBeTruthy();
  });
});

describe('Q2 projects', () => {
  test('the form has all six inputs, the image picker included', async () => {
    await renderApp('/manage/projects');
    for (const id of ['project-title', 'project-description', 'project-tech', 'project-github', 'project-live', 'project-image']) {
      expect(screen.getByTestId(id)).toBeTruthy();
    }
  });

  test('the page starts with every project in data/portfolio.js', async () => {
    await renderApp('/manage/projects');
    countIs('project-count', (await seed()).p);
  });

  test('adding a project raises the count and shows its card', async () => {
    await renderApp('/manage/projects');
    await addProject({ title: 'Weather Wise' });
    countIs('project-count', (await seed()).p + 1);
    expect(screen.getAllByText('Weather Wise').length).toBeGreaterThan(0);
  });

  test('an empty title is refused with "Title is required"', async () => {
    await renderApp('/manage/projects');
    await addProject({ title: '' });
    expect(screen.getByText('Title is required')).toBeTruthy();
    countIs('project-count', (await seed()).p);
  });

  test('the form clears after a successful add', async () => {
    await renderApp('/manage/projects');
    await addProject({ title: 'Weather Wise' });
    expect(screen.getByTestId('project-title').value).toBe('');
  });

  test('a new project appears on the portfolio page', async () => {
    await renderApp('/manage/projects');
    await addProject({ title: 'Weather Wise' });
    fireEvent.click(screen.getByTestId('nav-portfolio'));
    const cards = screen.getAllByTestId('project-card');
    expect(cards).toHaveLength((await seed()).p + 1);
    expect(cards.some((c) => c.textContent.includes('Weather Wise'))).toBe(true);
  });
});

describe('Q2b project image', () => {
  test('choosing an image shows a preview', async () => {
    await renderApp('/manage/projects');
    pickImage();
    const preview = await screen.findByTestId('project-image-preview');
    expect(preview.getAttribute('src')).toMatch(/^data:image\//);
  });

  test('the uploaded image is the picture on the project card on the portfolio', async () => {
    await renderApp('/manage/projects');
    pickImage();
    await screen.findByTestId('project-image-preview');
    await addProject({ title: 'With Picture' });
    fireEvent.click(screen.getByTestId('nav-portfolio'));
    const card = screen.getAllByTestId('project-card').find((c) => c.textContent.includes('With Picture'));
    expect(card.querySelector('img').getAttribute('src')).toMatch(/^data:image\//);
  });
});

describe('Q3 academic history and saving', () => {
  test('the form has all five inputs', async () => {
    await renderApp('/manage/education');
    for (const id of ['education-degree', 'education-institute', 'education-start', 'education-end', 'education-score']) {
      expect(screen.getByTestId(id)).toBeTruthy();
    }
  });

  test('adding a qualification raises the count by one', async () => {
    await renderApp('/manage/education');
    const { e } = await seed();
    countIs('education-count', e);
    await addEducation();
    countIs('education-count', e + 1);
  });

  test('an empty degree is refused with "Degree is required"', async () => {
    await renderApp('/manage/education');
    await addEducation({ degree: '' });
    expect(screen.getByText('Degree is required')).toBeTruthy();
    countIs('education-count', (await seed()).e);
  });

  test('a new qualification appears on the portfolio timeline', async () => {
    await renderApp('/manage/education');
    await addEducation({ degree: 'MPhil Data Science' });
    fireEvent.click(screen.getByTestId('nav-portfolio'));
    const entries = screen.getAllByTestId('education-entry');
    expect(entries).toHaveLength((await seed()).e + 1);
    expect(entries.some((e) => e.textContent.includes('MPhil Data Science'))).toBe(true);
  });

  test('an added project is saved under localStorage "portfolio.data"', async () => {
    await renderApp('/manage/projects');
    await addProject({ title: 'Weather Wise' });
    const saved = savedData();
    expect(saved).not.toBeNull();
    expect(saved.projects.some((p) => p.title === 'Weather Wise')).toBe(true);
  });
});
