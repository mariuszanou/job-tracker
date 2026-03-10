import ActionTypes from "../actionTypes.js";

function metaReducer(state, action) {
  switch (action.type) {
    case ActionTypes.META_SAVED_AT_SET:
      return {
        ...state,
        lastSavedAt: action.payload.timestamp,
      };

    case ActionTypes.APP_STATE_HYDRATE:
      return action.payload.state?.meta || state;

    default:
      return state;
  }
}

export default metaReducer;
