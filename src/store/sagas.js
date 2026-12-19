import { all, call, put, select, takeEvery } from 'redux-saga/effects';
import { addEducation, addProject, hydrate, selectEducation, selectProjects } from './portfolioSlice.js';
import { loadPortfolio, savePortfolio } from './storage.js';

export function* loadSaga() {
  const saved = yield call(loadPortfolio);
  // Ignore incomplete or malformed storage rather than replacing the seed lists.
  if (Array.isArray(saved?.projects) && Array.isArray(saved?.education)) {
    yield put(hydrate(saved));
  }
}

export function* saveSaga() {
  const projects = yield select(selectProjects);
  const education = yield select(selectEducation);
  yield call(savePortfolio, { projects, education });
}

export default function* rootSaga() {
  yield all([
    call(loadSaga),
    takeEvery([addProject.type, addEducation.type], saveSaga),
  ]);
}
