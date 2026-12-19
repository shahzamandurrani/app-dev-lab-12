import { createSlice, nanoid } from '@reduxjs/toolkit';
import { education, projects } from '../data/portfolio.js';

// Given: your own data/portfolio.js (from Lab 11) is the starting point; every
// entry gets an id so lists can be keyed by it rather than by title or index.
const initialState = {
  projects: projects.map((p, i) => ({ id: `project-${i + 1}`, ...p })),
  education: education.map((e, i) => ({ id: `education-${i + 1}`, ...e })),
};

const portfolioSlice = createSlice({
  name: 'portfolio',
  initialState,
  reducers: {
    addProject: {
      reducer(state, action) {
        state.projects.unshift(action.payload);
      },
      prepare(project) {
        return { payload: { ...project, id: nanoid() } };
      },
    },
    addEducation: {
      reducer(state, action) {
        state.education.push(action.payload);
      },
      prepare(qualification) {
        return { payload: { ...qualification, id: nanoid() } };
      },
    },
    hydrate(state, action) {
      state.projects = action.payload.projects;
      state.education = action.payload.education;
    },
  },
});

export const { addProject, addEducation, hydrate } = portfolioSlice.actions;
export default portfolioSlice.reducer;

// Selectors: components read state through these, never state.portfolio directly.
export const selectProjects = (state) => state.portfolio.projects;
export const selectEducation = (state) => state.portfolio.education;
