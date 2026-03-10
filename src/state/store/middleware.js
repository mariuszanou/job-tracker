/**
 * Middleware utilities (Redux-style).
 *
 * Usage:
 * import { applyMiddleware } from "./state/store/middleware.js";
 * const store = createStore(rootReducer, preloadedState, applyMiddleware(logger, effects));
 */

export function applyMiddleware(...middlewares) {
  return (createStore) => (reducer, preloadedState) => {
    const store = createStore(reducer, preloadedState);

    let dispatch = store.dispatch;

    const middlewareAPI = {
      getState: store.getState,
      dispatch: (action) => dispatch(action), // always points to the latest dispatch
    };

    const chain = middlewares.filter(Boolean).map((mw, idx) => {
      if (typeof mw !== "function") {
        throw new Error(
          `applyMiddleware: middleware at index ${idx} is not a function`,
        );
      }
      return mw(middlewareAPI);
    });

    // Compose right-to-left
    dispatch = compose(...chain)(store.dispatch);

    return {
      ...store,
      dispatch,
    };
  };
}

export function compose(...funcs) {
  if (funcs.length === 0) {
    return (arg) => arg;
  }
  if (funcs.length === 1) {
    return funcs[0];
  }
  return funcs.reduce(
    (a, b) =>
      (...args) =>
        a(b(...args)),
  );
}

/**
 * Optional: a tiny logger middleware you can use during development.
 * Enable it only in dev builds / when desired.
 */
export function logger({ getState }) {
  return (next) => (action) => {
    const prev = getState();
    const result = next(action);
    const nextState = getState();

    // Keep logs readable and compact
    console.groupCollapsed(`action: ${action.type}`);
    console.log("payload:", { ...action, type: undefined });
    console.log("prev:", prev);
    console.log("next:", nextState);
    console.groupEnd();

    return result;
  };
}
