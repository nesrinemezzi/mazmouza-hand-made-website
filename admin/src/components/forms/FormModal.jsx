import React from "react";

function FormModal({ isOpen, onClose, title, children }) {
  return (
    <dialog className={`modal ${isOpen ? "modal-open" : ""} custom-modal`}>
      <div className="modal-box max-w-2xl w-full">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold">{title}</h3>

          <button className="btn btn-sm btn-circle btn-ghost" onClick={onClose}>
            ✕
          </button>
        </div>

        {children}
      </div>

      <form method="dialog" className="modal-backdrop">
        <button onClick={onClose}>close</button>
      </form>
    </dialog>
  );
}

export default FormModal;
