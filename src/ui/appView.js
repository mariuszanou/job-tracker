import h from "./dom/h.js";
import applicationsListView from "./views/applicationsListView.js";
import applicationDetailView from "./views/applicationDetailView.js";

export default function appView(state, store) {
  const routeName = state.ui.route.name;

  let currentView;

  switch (routeName) {
    case "applicationDetail":
      currentView = applicationDetailView(state, store);
      break;

    case "applications":
    default:
      currentView = applicationsListView(state, store);
      break;
  }

  return h("main", { className: "app-shell" }, currentView);
}
