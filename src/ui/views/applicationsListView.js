import h from "../dom/h.js";
import {
  selectVisibleApplications,
  selectHasApplications,
  selectApplicationCountsByStatus,
} from "../../state/selectors/applications.js";
import {
  setFilterQuery,
  setFilterStatus,
  setSort,
} from "../../state/actions.js";
import { navigateToApplicationDetail } from "../../app/router.js";
import appFormModal from "../components/appFormModal.js";
import { openAppFormModal } from "../components/modals.js";

function createFiltersBar(state, store) {
  const wrapper = h("div", { className: "filters-bar" });

  const searchInput = h("input", {
    id: "applications-search-input",
    className: "input",
    type: "search",
    placeholder: "Search by company or role...",
    value: state.ui.filters.query,
    oninput: (e) => {
      store.dispatch(setFilterQuery(e.target.value));
    },
  });

  const statusSelect = h(
    "select",
    {
      id: "applications-status-filter",
      className: "select",
      onchange: (e) => {
        store.dispatch(setFilterStatus(e.target.value));
      },
    },
    h("option", {
      value: "all",
      text: "All statuses",
      selected: state.ui.filters.status === "all" ? "selected" : null,
    }),
    h("option", {
      value: "wishlist",
      text: "Wishlist",
      selected: state.ui.filters.status === "wishlist" ? "selected" : null,
    }),
    h("option", {
      value: "applied",
      text: "Applied",
      selected: state.ui.filters.status === "applied" ? "selected" : null,
    }),
    h("option", {
      value: "interview",
      text: "Interview",
      selected: state.ui.filters.status === "interview" ? "selected" : null,
    }),
    h("option", {
      value: "offer",
      text: "Offer",
      selected: state.ui.filters.status === "offer" ? "selected" : null,
    }),
    h("option", {
      value: "rejected",
      text: "Rejected",
      selected: state.ui.filters.status === "rejected" ? "selected" : null,
    }),
  );

  const sortKeySelect = h(
    "select",
    {
      id: "applications-sort-key",
      className: "select",
      onchange: (e) => {
        store.dispatch(setSort(e.target.value, state.ui.sort.dir));
      },
    },
    h("option", {
      value: "updatedAt",
      text: "Sort: Last Updated",
      selected: state.ui.sort.key === "updatedAt" ? "selected" : null,
    }),
    h("option", {
      value: "company",
      text: "Sort: Company",
      selected: state.ui.sort.key === "company" ? "selected" : null,
    }),
    h("option", {
      value: "status",
      text: "Sort: Status",
      selected: state.ui.sort.key === "status" ? "selected" : null,
    }),
  );

  const sortDirButton = h(
    "button",
    {
      className: "button",
      type: "button",
      onclick: () => {
        const nextDir = state.ui.sort.dir === "asc" ? "desc" : "asc";
        store.dispatch(setSort(state.ui.sort.key, nextDir));
      },
    },
    state.ui.sort.dir === "asc" ? "Ascending ↑" : "Descending ↓",
  );

  const addButton = h(
    "button",
    {
      className: "button button--primary",
      type: "button",
      onclick: () => {
        const content = document.getElementById("app-form-modal-content");
        content.replaceChildren(appFormModal(store));
        openAppFormModal();
      },
    },
    "Add Application",
  );

  wrapper.append(
    searchInput,
    statusSelect,
    sortKeySelect,
    sortDirButton,
    addButton,
  );
  return wrapper;
}

function createApplicationCard(application) {
  return h(
    "button",
    {
      className: "application-card",
      type: "button",
      onclick: () => navigateToApplicationDetail(application.id),
    },
    h(
      "div",
      { className: "application-card__top" },
      h("h3", {
        className: "application-card__company",
        text: application.company,
      }),
      h("span", {
        className: `status-badge status-badge--${application.status}`,
        text: application.status,
      }),
    ),
    h("p", { className: "application-card__role", text: application.role }),
    h(
      "div",
      { className: "application-card__meta" },
      h("span", { text: application.location || "No location" }),
      h("span", {
        text: application.appliedDate
          ? `Applied: ${application.appliedDate}`
          : "Not yet applied",
      }),
      h("span", {
        text: `Updated: ${new Date(application.updatedAt).toLocaleDateString()}`,
      }),
    ),
  );
}

function createSummaryBar(state) {
  const counts = selectApplicationCountsByStatus(state);

  return h(
    "div",
    { className: "summary-bar" },
    h("div", { className: "summary-pill", text: `Total: ${counts.total}` }),
    h("div", {
      className: "summary-pill",
      text: `Wishlist: ${counts.wishlist}`,
    }),
    h("div", { className: "summary-pill", text: `Applied: ${counts.applied}` }),
    h("div", {
      className: "summary-pill",
      text: `Interview: ${counts.interview}`,
    }),
    h("div", { className: "summary-pill", text: `Offer: ${counts.offer}` }),
    h("div", {
      className: "summary-pill",
      text: `Rejected: ${counts.rejected}`,
    }),
  );
}

export default function applicationsListView(state, store) {
  const container = h("section", { className: "view view--applications" });

  const header = h(
    "div",
    { className: "page-header" },
    h("h1", { className: "page-title", text: "Job Applications" }),
    h("p", {
      className: "page-subtitle",
      text: "Track companies, roles, statuses, and next steps.",
    }),
  );

  const filtersBar = createFiltersBar(state, store);
  const summaryBar = createSummaryBar(state);
  const applications = selectVisibleApplications(state);
  const hasApplications = selectHasApplications(state);

  let content;

  if (!hasApplications) {
    content = h(
      "div",
      { className: "empty-state" },
      h("h2", { text: "No applications yet" }),
      h("p", {
        text: "Start tracking your job search by adding your first application.",
      }),
    );
  } else if (applications.length === 0) {
    content = h(
      "div",
      { className: "empty-state" },
      h("h2", { text: "No matching results" }),
      h("p", {
        text: "Try changing your search query or status filter.",
      }),
    );
  } else {
    content = h(
      "div",
      { className: "applications-grid" },
      applications.map((application) => createApplicationCard(application)),
    );
  }

  container.append(header, summaryBar, filtersBar, content);
  return container;
}
