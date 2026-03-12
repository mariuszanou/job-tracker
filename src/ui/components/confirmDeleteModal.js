import h from "../dom/h.js";
import { deleteApplication } from "../../state/actions.js";
import { closeConfirmDeleteModal } from "./modals.js";
import toast from "./toast.js";

export default function confirmDeleteModal(store, application) {
  const wrapper = h("div", { className: "confirm-delete" });

  const text = h("p", {
    text: `Are you sure you want to delete ${application.company} — ${application.role}?`,
  });

  const cancelButton = h(
    "button",
    {
      className: "button button--ghost",
      type: "button",
      onclick: () => closeConfirmDeleteModal(),
    },
    "Cancel",
  );

  const deleteButton = h(
    "button",
    {
      className: "button button--danger",
      type: "button",
      onclick: () => {
        store.dispatch(deleteApplication(application.id));
        toast.info("Application deleted", { title: "Deleted" });
        closeConfirmDeleteModal();
      },
    },
    "Delete",
  );

  const actions = h(
    "div",
    { className: "form-actions" },
    cancelButton,
    deleteButton,
  );

  wrapper.append(text, actions);
  return wrapper;
}
