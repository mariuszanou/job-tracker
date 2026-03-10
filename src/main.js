import createStore from "./state/store/createStore.js";
import { applyMiddleware, logger } from "./state/store/middleware.js";
import rootReducer from "./state/rootReducer.js";
import initialState from "./state/initialState.js";

import { hydrateAppState } from "./state/actions.js";
import { loadState, createDebouncedSaver } from "./app/persist.js";
import { initRouter } from "./app/router.js";

const isDev = true;

const store = createStore(
  rootReducer,
  initialState,
  applyMiddleware(isDev ? logger : null),
);

const persistedState = loadState();
if (persistedState) {
  store.dispatch(hydrateAppState(persistedState));
}

const debouncedSave = createDebouncedSaver(300);

function render() {
  const state = store.getState();

  console.clear();
  console.log("Current app state:");
  console.log(state);
}

store.subscribe(() => {
  const state = store.getState();

  render();
  debouncedSave(state);
});

initRouter(store);
render();

window.store = store;
