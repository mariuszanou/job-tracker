import createStore from "./state/store/createStore.js";
import { applyMiddleware, logger } from "./state/store/middleware.js";
import rootReducer from "./state/rootReducer.js";
import initialState from "./state/initialState.js";

import { hydrateAppState } from "./state/actions.js";
import { loadState, createDebouncedSaver } from "./app/persist.js";
import { initRouter } from "./app/router.js";

import appView from "./ui/appView.js";
import { initAppModals } from "./ui/components/modals.js";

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
const appRoot = document.getElementById("app");

initAppModals();

function render() {
  const state = store.getState();
  const nextTree = appView(state, store);

  appRoot.replaceChildren(nextTree);
}

store.subscribe(() => {
  const state = store.getState();
  render();
  debouncedSave(state);
});

initRouter(store);
render();

window.store = store;
