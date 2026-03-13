import createStore from "../state/store/createStore.js";
import { applyMiddleware, logger } from "../state/store/middleware.js";
import rootReducer from "../state/rootReducer.js";
import initialState from "../state/initialState.js";

import { hydrateAppState } from "../state/actions.js";
import { loadState, createDebouncedSaver } from "../app/persist.js";
import { initRouter } from "../app/router.js";

import appView from "../ui/appView.js";
import { initAppModals } from "../ui/components/modals.js";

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

function getFocusSnapshot() {
  const active = document.activeElement;

  if (!active) return null;

  const isTextInput =
    active.tagName === "INPUT" || active.tagName === "TEXTAREA";

  return {
    id: active.id || null,
    selectionStart: isTextInput ? active.selectionStart : null,
    selectionEnd: isTextInput ? active.selectionEnd : null,
  };
}

function restoreFocusSnapshot(snapshot) {
  if (!snapshot || !snapshot.id) return;

  const nextEl = document.getElementById(snapshot.id);
  if (!nextEl) return;

  nextEl.focus();

  const canSetSelection =
    typeof snapshot.selectionStart === "number" &&
    typeof snapshot.selectionEnd === "number" &&
    typeof nextEl.setSelectionRange === "function";

  if (canSetSelection) {
    nextEl.setSelectionRange(snapshot.selectionStart, snapshot.selectionEnd);
  }
}

function render() {
  const state = store.getState();
  const focusSnapshot = getFocusSnapshot();
  const nextTree = appView(state, store);

  appRoot.replaceChildren(nextTree);

  restoreFocusSnapshot(focusSnapshot);
}

store.subscribe(() => {
  const state = store.getState();
  render();
  debouncedSave(state);
});

initRouter(store);
render();

window.store = store;
