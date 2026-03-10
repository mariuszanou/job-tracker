import ActionTypes from "../actionTypes.js";

const VALID_STATUSES = new Set([
  "wishlist",
  "applied",
  "interview",
  "offer",
  "rejected",
]);

function isValidApplication(application) {
  if (!application) return false;
  if (typeof application.id !== "string" || application.id.trim() === "")
    return false;
  if (
    typeof application.company !== "string" ||
    application.company.trim() === ""
  )
    return false;
  if (typeof application.role !== "string" || application.role.trim() === "")
    return false;
  if (!VALID_STATUSES.has(application.status)) return false;

  if (
    application.url &&
    typeof application.url === "string" &&
    !application.url.startsWith("http")
  ) {
    return false;
  }

  return true;
}

function applicationsReducer(state, action) {
  switch (action.type) {
    case ActionTypes.APP_ADD: {
      const application = action.payload.application;

      if (!isValidApplication(application)) {
        console.warn(
          "APP_ADD rejected: invalid application payload",
          application,
        );
        return state;
      }

      return {
        ...state,
        byId: {
          ...state.byId,
          [application.id]: application,
        },
        allIds: [...state.allIds, application.id],
      };
    }

    case ActionTypes.APP_UPDATE: {
      const { id, changes } = action.payload;
      const existing = state.byId[id];

      if (!existing) {
        console.warn(`APP_UPDATE rejected: application "${id}" not found`);
        return state;
      }

      const next = {
        ...existing,
        ...changes,
        updatedAt: Date.now(),
      };

      if (!isValidApplication(next)) {
        console.warn("APP_UPDATE rejected: invalid updated application", next);
        return state;
      }

      return {
        ...state,
        byId: {
          ...state.byId,
          [id]: next,
        },
      };
    }

    case ActionTypes.APP_DELETE: {
      const { id } = action.payload;

      if (!state.byId[id]) return state;

      const nextById = { ...state.byId };
      delete nextById[id];

      return {
        ...state,
        byId: nextById,
        allIds: state.allIds.filter((appId) => appId !== id),
      };
    }

    case ActionTypes.APP_STATE_HYDRATE:
      return action.payload.state?.entities?.applications || state;

    default:
      return state;
  }
}

export default applicationsReducer;
