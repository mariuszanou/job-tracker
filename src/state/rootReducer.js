import initialState from "./initialState.js";
import uiReducer from "./reducers/uiReducer.js";
import applicationsReducer from "./reducers/applicationsReducer.js";
import metaReducer from "./reducers/metaReducer.js";

function rootReducer(state = initialState, action) {
  return {
    meta: metaReducer(state.meta, action),

    ui: uiReducer(state.ui, action),

    entities: {
      applications: applicationsReducer(state.entities.applications, action),
    },
  };
}

export default rootReducer;
