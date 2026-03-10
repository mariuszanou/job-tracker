import { routeChanged, setActiveApplication } from "../state/actions.js";

function parseHash(hash) {
  const cleaned = hash.replace(/^#\/?/, "").trim();

  if (!cleaned || cleaned === "applications") {
    return {
      name: "applications",
      params: {},
    };
  }

  const parts = cleaned.split("/");

  if (parts[0] === "applications" && parts[1]) {
    return {
      name: "applicationDetail",
      params: { id: parts[1] },
    };
  }

  return {
    name: "applications",
    params: {},
  };
}

export function syncRouteFromLocation(store) {
  const route = parseHash(window.location.hash);

  store.dispatch(routeChanged(route.name, route.params));

  if (route.name === "applicationDetail") {
    store.dispatch(setActiveApplication(route.params.id));
  } else {
    store.dispatch(setActiveApplication(null));
  }
}

export function initRouter(store) {
  const handleRouteChange = () => {
    syncRouteFromLocation(store);
  };

  window.addEventListener("hashchange", handleRouteChange);

  // Initial route sync
  handleRouteChange();

  return function destroyRouter() {
    window.removeEventListener("hashchange", handleRouteChange);
  };
}

export function navigateToApplications() {
  window.location.hash = "#/applications";
}

export function navigateToApplicationDetail(id) {
  window.location.hash = `#/applications/${id}`;
}
