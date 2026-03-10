import ActionTypes from "./actionTypes.js";

function createId(prefix = "a") {
  return `${prefix}_${Date.now()}_${Math.random().toString(16).slice(2, 8)}`;
}

export function routeChanged(name, params = {}) {
  return {
    type: ActionTypes.ROUTE_CHANGED,
    payload: { name, params },
  };
}

export function setFilterQuery(query) {
  return {
    type: ActionTypes.FILTER_SET_QUERY,
    payload: { query },
  };
}

export function setFilterStatus(status) {
  return {
    type: ActionTypes.FILTER_SET_STATUS,
    payload: { status },
  };
}

export function setSort(key, dir) {
  return {
    type: ActionTypes.SORT_SET,
    payload: { key, dir },
  };
}

export function setActiveApplication(id) {
  return {
    type: ActionTypes.SELECTION_SET_ACTIVE,
    payload: { id },
  };
}

export function openModal(name) {
  return {
    type: ActionTypes.MODAL_OPEN,
    payload: { name },
  };
}

export function closeModal(name) {
  return {
    type: ActionTypes.MODAL_CLOSE,
    payload: { name },
  };
}

export function addApplication(data) {
  const now = Date.now();

  const application = {
    id: createId("app"),
    company: data.company?.trim() || "",
    role: data.role?.trim() || "",
    status: data.status || "wishlist",
    url: data.url?.trim() || "",
    location: data.location?.trim() || "",
    appliedDate: data.appliedDate || "",
    notes: data.notes?.trim() || "",
    createdAt: now,
    updatedAt: now,
  };

  return {
    type: ActionTypes.APP_ADD,
    payload: { application },
  };
}

export function updateApplication(id, changes) {
  return {
    type: ActionTypes.APP_UPDATE,
    payload: {
      id,
      changes: {
        ...changes,
        company: changes.company?.trim?.() ?? changes.company,
        role: changes.role?.trim?.() ?? changes.role,
        url: changes.url?.trim?.() ?? changes.url,
        location: changes.location?.trim?.() ?? changes.location,
        notes: changes.notes?.trim?.() ?? changes.notes,
      },
    },
  };
}

export function deleteApplication(id) {
  return {
    type: ActionTypes.APP_DELETE,
    payload: { id },
  };
}

export function hydrateAppState(state) {
  return {
    type: ActionTypes.APP_STATE_HYDRATE,
    payload: { state },
  };
}

export function setLastSavedAt(timestamp = Date.now()) {
  return {
    type: ActionTypes.META_SAVED_AT_SET,
    payload: { timestamp },
  };
}
