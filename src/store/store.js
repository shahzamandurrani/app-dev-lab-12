import { configureStore } from '@reduxjs/toolkit';
import createSagaMiddleware from 'redux-saga';
import portfolioReducer from './portfolioSlice.js';
import rootSaga from './sagas.js';

// Given: do not edit. A function, not a single store, so every test can start from a fresh one.
export function makeStore() {
  const sagaMiddleware = createSagaMiddleware();
  const store = configureStore({
    reducer: { portfolio: portfolioReducer },
    middleware: (getDefault) => getDefault({ thunk: false }).concat(sagaMiddleware),
  });
  sagaMiddleware.run(rootSaga);
  return store;
}
