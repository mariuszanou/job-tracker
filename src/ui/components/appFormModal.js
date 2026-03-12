import h from "../dom/h.js";
import { addApplication, updateApplication } from "../../state/actions.js";
import { closeAppFormModal } from "./modals.js";
import toast from "./toast.js";

export default function appFormModal(store, application = null) {
  const isEdit = Boolean(application);

  const form = h("form", { className: "app-form" });

  const companyInput = h("input", {
    className: "input",
    type: "text",
    name: "company",
    placeholder: "Company",
    required: "required",
    value: application?.company || "",
  });

  const roleInput = h("input", {
    className: "input",
    type: "text",
    name: "role",
    placeholder: "Role / Title",
    required: "required",
    value: application?.role || "",
  });

  const statusSelect = h(
    "select",
    { className: "select", name: "status" },
    h("option", {
      value: "wishlist",
      text: "Wishlist",
      selected: application?.status === "wishlist" ? "selected" : null,
    }),
    h("option", {
      value: "applied",
      text: "Applied",
      selected: application?.status === "applied" ? "selected" : null,
    }),
    h("option", {
      value: "interview",
      text: "Interview",
      selected: application?.status === "interview" ? "selected" : null,
    }),
    h("option", {
      value: "offer",
      text: "Offer",
      selected: application?.status === "offer" ? "selected" : null,
    }),
    h("option", {
      value: "rejected",
      text: "Rejected",
      selected: application?.status === "rejected" ? "selected" : null,
    }),
  );

  const urlInput = h("input", {
    className: "input",
    type: "url",
    name: "url",
    placeholder: "Job posting URL",
    value: application?.url || "",
  });

  const locationInput = h("input", {
    className: "input",
    type: "text",
    name: "location",
    placeholder: "Location",
    value: application?.location || "",
  });

  const appliedDateInput = h("input", {
    className: "input",
    type: "date",
    name: "appliedDate",
    value: application?.appliedDate || "",
  });

  const notesInput = h("textarea", {
    className: "textarea",
    name: "notes",
    placeholder: "Notes",
  });

  notesInput.value = application?.notes || "";

  const submitButton = h(
    "button",
    { className: "button button--primary", type: "submit" },
    isEdit ? "Update Application" : "Save Application",
  );

  const cancelButton = h(
    "button",
    {
      className: "button button--ghost",
      type: "button",
      onclick: () => closeAppFormModal(),
    },
    "Cancel",
  );

  const actions = h(
    "div",
    { className: "form-actions" },
    submitButton,
    cancelButton,
  );

  form.append(
    companyInput,
    roleInput,
    statusSelect,
    urlInput,
    locationInput,
    appliedDateInput,
    notesInput,
    actions,
  );

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const formData = new FormData(form);

    const payload = {
      company: formData.get("company"),
      role: formData.get("role"),
      status: formData.get("status"),
      url: formData.get("url"),
      location: formData.get("location"),
      appliedDate: formData.get("appliedDate"),
      notes: formData.get("notes"),
    };

    if (isEdit) {
      store.dispatch(updateApplication(application.id, payload));
      toast.success("Application updated", { title: "Success" });
    } else {
      store.dispatch(addApplication(payload));
      toast.success("Application added", { title: "Success" });
    }

    closeAppFormModal();
  });

  return form;
}
