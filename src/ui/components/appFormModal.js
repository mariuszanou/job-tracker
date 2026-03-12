import h from "../dom/h.js";
import { addApplication, updateApplication } from "../../state/actions.js";
import { closeAppFormModal } from "./modals.js";
import toast from "./toast.js";

function validateForm(values) {
  const errors = {};

  if (!values.company.trim()) {
    errors.company = "Company is required.";
  }

  if (!values.role.trim()) {
    errors.role = "Role / Title is required.";
  }

  if (!values.status.trim()) {
    errors.status = "Status is required.";
  }

  const trimmedUrl = values.url.trim();

  if (trimmedUrl && !/^https?:\/\//i.test(trimmedUrl)) {
    errors.url = "URL must start with http:// or https://.";
  }

  if (values.status === "applied" && !values.appliedDate.trim()) {
    errors.appliedDate = "Applied Date is required when status is Applied.";
  }

  return errors;
}

function createFieldError(message) {
  return h("p", {
    className: "field-error",
    text: message,
  });
}

export default function appFormModal(store, application = null) {
  const isEdit = Boolean(application);

  const form = h("form", { className: "app-form", novalidate: "novalidate" });
  const errorContainer = h("div", {
    className: "form-error-summary",
    hidden: "hidden",
  });

  const companyInput = h("input", {
    id: "application-company-input",
    className: "input",
    type: "text",
    name: "company",
    placeholder: "Company",
    value: application?.company || "",
  });

  const companyError = h("div");

  const roleInput = h("input", {
    id: "application-role-input",
    className: "input",
    type: "text",
    name: "role",
    placeholder: "Role / Title",
    value: application?.role || "",
  });

  const roleError = h("div");

  const statusSelect = h(
    "select",
    {
      id: "application-status-select",
      className: "select",
      name: "status",
    },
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

  const statusError = h("div");

  const urlInput = h("input", {
    id: "application-url-input",
    className: "input",
    type: "url",
    name: "url",
    placeholder: "Job posting URL",
    value: application?.url || "",
  });

  const urlError = h("div");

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

  const appliedDateError = h("div");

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

  function clearErrors() {
    errorContainer.hidden = true;
    errorContainer.replaceChildren();

    [companyInput, roleInput, statusSelect, urlInput, appliedDateInput].forEach(
      (field) => {
        field.classList.remove("input--error");
        field.removeAttribute("aria-invalid");
      },
    );

    companyError.replaceChildren();
    roleError.replaceChildren();
    statusError.replaceChildren();
    urlError.replaceChildren();
    appliedDateError.replaceChildren();
  }

  function showErrors(errors) {
    clearErrors();

    const messages = Object.values(errors);
    if (messages.length) {
      errorContainer.hidden = false;
      errorContainer.replaceChildren(
        h("strong", { text: "Please fix the following:" }),
        h(
          "ul",
          {},
          messages.map((msg) => h("li", { text: msg })),
        ),
      );
    }

    if (errors.company) {
      companyInput.classList.add("input--error");
      companyInput.setAttribute("aria-invalid", "true");
      companyError.replaceChildren(createFieldError(errors.company));
    }

    if (errors.role) {
      roleInput.classList.add("input--error");
      roleInput.setAttribute("aria-invalid", "true");
      roleError.replaceChildren(createFieldError(errors.role));
    }

    if (errors.status) {
      statusSelect.classList.add("input--error");
      statusSelect.setAttribute("aria-invalid", "true");
      statusError.replaceChildren(createFieldError(errors.status));
    }

    if (errors.appliedDate) {
      appliedDateInput.classList.add("input--error");
      appliedDateInput.setAttribute("aria-invalid", "true");
      appliedDateError.replaceChildren(createFieldError(errors.appliedDate));
    }

    if (errors.url) {
      urlInput.classList.add("input--error");
      urlInput.setAttribute("aria-invalid", "true");
      urlError.replaceChildren(createFieldError(errors.url));
    }
  }

  form.append(
    h("h2", { text: isEdit ? "Edit Application" : "Add Application" }),
    errorContainer,

    companyInput,
    companyError,

    roleInput,
    roleError,

    statusSelect,
    statusError,

    urlInput,
    urlError,

    locationInput,
    appliedDateInput,
    appliedDateError,
    notesInput,
    actions,
  );

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const formData = new FormData(form);

    const payload = {
      company: formData.get("company") || "",
      role: formData.get("role") || "",
      status: formData.get("status") || "",
      url: formData.get("url") || "",
      location: formData.get("location") || "",
      appliedDate: formData.get("appliedDate") || "",
      notes: formData.get("notes") || "",
    };

    const errors = validateForm(payload);

    if (Object.keys(errors).length > 0) {
      showErrors(errors);

      const firstInvalid = companyInput.classList.contains("input--error")
        ? companyInput
        : roleInput.classList.contains("input--error")
          ? roleInput
          : statusSelect.classList.contains("input--error")
            ? statusSelect
            : urlInput.classList.contains("input--error")
              ? urlInput
              : appliedDateInput.classList.contains("input--error")
                ? appliedDateInput
                : null;

      firstInvalid?.focus();
      return;
    }

    clearErrors();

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
