import ActionTypes from "../actionTypes.js";

function uiReducer(state, action) {
  switch (action.type) {
    case ActionTypes.ROUTE_CHANGED:
      return {
        ...state,
        route: {
          name: action.payload.name,
          params: action.payload.params || {},
        },
      };

    case ActionTypes.FILTER_SET_QUERY:
      return {
        ...state,
        filters: {
          ...state.filters,
          query: action.payload.query,
        },
      };

    case ActionTypes.FILTER_SET_STATUS:
      return {
        ...state,
        filters: {
          ...state.filters,
          status: action.payload.status,
        },
      };

    case ActionTypes.SORT_SET:
      return {
        ...state,
        sort: {
          key: action.payload.key,
          dir: action.payload.dir,
        },
      };

    case ActionTypes.SELECTION_SET_ACTIVE:
      return {
        ...state,
        selection: {
          ...state.selection,
          activeApplicationId: action.payload.id,
        },
      };

    case ActionTypes.MODAL_OPEN:
      return {
        ...state,
        modals: {
          ...state.modals,
          [action.payload.name]: true,
        },
      };

    case ActionTypes.MODAL_CLOSE:
      return {
        ...state,
        modals: {
          ...state.modals,
          [action.payload.name]: false,
        },
      };

    case ActionTypes.APP_DELETE: {
      const deletedId = action.payload.id;
      const isActive = state.selection.activeApplicationId === deletedId;

      return {
        ...state,
        selection: {
          ...state.selection,
          activeApplicationId: isActive
            ? null
            : state.selection.activeApplicationId,
        },
        modals: {
          ...state.modals,
          confirmDeleteOpen: false,
        },
        route: isActive ? { name: "applications", params: {} } : state.route,
      };
    }

    case ActionTypes.APP_STATE_HYDRATE:
      return {
        ...state,
        filters: action.payload.state?.ui?.filters || state.filters,
        sort: action.payload.state?.ui?.sort || state.sort,
      };

    default:
      return state;
  }
}

export default uiReducer;
