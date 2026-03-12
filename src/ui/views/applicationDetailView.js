import h from "../dom/h.js";
import { selectActiveApplication } from "../../state/selectors/applications.js";
import { navigateToApplications } from "../../app/router.js";
import appFormModal from "../components/appFormModal.js";
import confirmDeleteModal from "../components/confirmDeleteModal.js";
import {
  openAppFormModal,
  openConfirmDeleteModal,
} from "../components/modals.js";

function detailRow(label, value) {
  const valueNode =
    value instanceof Node
      ? value
      : h("span", { className: "detail-row__value", text: value || "—" });

  return h(
    "div",
    { className: "detail-row" },
    h("span", { className: "detail-row__label", text: label }),
    valueNode,
  );
}

export default function applicationDetailView(state, store) {
  const application = selectActiveApplication(state);

  const container = h("section", { className: "view view--detail" });

  if (!application) {
    container.append(
      h(
        "button",
        {
          className: "button button--ghost",
          type: "button",
          onclick: () => navigateToApplications(),
        },
        "← Back to Applications",
      ),
      h(
        "div",
        { className: "empty-state" },
        h("h2", { text: "Application not found" }),
        h("p", { text: "The selected application does not exist." }),
      ),
    );

    return container;
  }

  const backButton = h(
    "button",
    {
      className: "button button--ghost",
      type: "button",
      onclick: () => navigateToApplications(),
    },
    "← Back to Applications",
  );

  const header = h(
    "div",
    { className: "page-header" },
    h("h1", { className: "page-title", text: application.company }),
    h("p", { className: "page-subtitle", text: application.role }),
  );

  const status = h("span", {
    className: `status-badge status-badge--${application.status}`,
    text: application.status,
  });

  const actions = h(
    "div",
    { className: "detail-actions" },
    h(
      "button",
      {
        className: "button",
        type: "button",
        onclick: () => {
          const content = document.getElementById("app-form-modal-content");
          content.replaceChildren(appFormModal(store, application));
          openAppFormModal();
        },
      },
      "Edit",
    ),
    h(
      "button",
      {
        className: "button button--danger",
        type: "button",
        onclick: () => {
          const content = document.getElementById(
            "confirm-delete-modal-content",
          );
          content.replaceChildren(confirmDeleteModal(store, application));
          openConfirmDeleteModal();
        },
      },
      "Delete",
    ),
  );

  const linkValue = application.url
    ? h(
        "a",
        {
          className: "detail-link",
          href: application.url,
          target: "_blank",
          rel: "noopener noreferrer",
        },
        application.url,
      )
    : "—";

  const detailsCard = h(
    "div",
    { className: "detail-card" },
    h("h2", { text: "Application Details" }),
    detailRow("Company", application.company),
    detailRow("Role", application.role),
    detailRow("Status", application.status),
    detailRow("Location", application.location),
    detailRow("Applied Date", application.appliedDate),
    detailRow("Job Link", linkValue),
    detailRow("Created", new Date(application.createdAt).toLocaleString()),
    detailRow("Last Updated", new Date(application.updatedAt).toLocaleString()),
  );

  const notesCard = h(
    "div",
    { className: "detail-card" },
    h("h2", { text: "Notes" }),
    h("p", { text: application.notes || "No notes added yet." }),
  );

  container.append(backButton, header, status, actions, detailsCard, notesCard);

  return container;
}
