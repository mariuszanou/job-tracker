/**
 * Minimal Redux-like store for vanilla JS apps.
 *
 * API:
 * - createStore(reducer, preloadedState?, enhancer?)
 * - store.getState()
 * - store.dispatch(action)
 * - store.subscribe(listener) -> unsubscribe()
 *
 * Enhancers / middleware are optional but supported.
 */

export default function createStore(reducer, preloadedState, enhancer) {
  if (typeof reducer !== "function") {
    throw new Error("createStore: reducer must be a function");
  }

  // Support signature: createStore(reducer, enhancer)
  if (typeof preloadedState === "function" && enhancer === undefined) {
    enhancer = preloadedState;
    preloadedState = undefined;
  }

  // If enhancer is provided, use it
  if (typeof enhancer === "function") {
    return enhancer(createStore)(reducer, preloadedState);
  }

  let state = preloadedState;
  let listeners = new Set();
  let isDispatching = false;

  function getState() {
    return state;
  }

  function subscribe(listener) {
    if (typeof listener !== "function") {
      throw new Error("store.subscribe: listener must be a function");
    }

    listeners.add(listener);

    // unsubscribe function
    return function unsubscribe() {
      listeners.delete(listener);
    };
  }

  function dispatch(action) {
    if (!action || typeof action !== "object") {
      throw new Error("store.dispatch: action must be an object");
    }

    if (typeof action.type !== "string" || action.type.length === 0) {
      throw new Error("store.dispatch: action.type must be a non-empty string");
    }

    if (isDispatching) {
      throw new Error("store.dispatch: reducers may not dispatch actions");
    }

    try {
      isDispatching = true;
      state = reducer(state, action);
    } finally {
      isDispatching = false;
    }

    // Notify subscribers
    listeners.forEach((fn) => {
      try {
        fn();
      } catch (err) {
        // Keep other listeners running even if one fails
        console.error("Store subscriber error:", err);
      }
    });

    return action;
  }

  // Initialize state by running reducer once
  dispatch({ type: "@@store/INIT" });

  return {
    getState,
    dispatch,
    subscribe,
  };
}
