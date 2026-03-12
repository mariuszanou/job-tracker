import Modal from "../../lib/pureui/components/modal/Modal.js";

let appFormModalInstance = null;
let confirmDeleteModalInstance = null;

export function initAppModals() {
  const appFormEl = document.getElementById("appFormModal");
  const confirmDeleteEl = document.getElementById("confirmDeleteModal");

  appFormModalInstance = new Modal(appFormEl);
  confirmDeleteModalInstance = new Modal(confirmDeleteEl);
}

export function openAppFormModal() {
  appFormModalInstance?.open();
}

export function closeAppFormModal() {
  appFormModalInstance?.close();
}

export function openConfirmDeleteModal() {
  confirmDeleteModalInstance?.open();
}

export function closeConfirmDeleteModal() {
  confirmDeleteModalInstance?.close();
}
