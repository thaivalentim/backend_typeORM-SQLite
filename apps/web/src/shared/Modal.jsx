import { useId, useLayoutEffect, useRef } from 'react';
import './modal.css';

export function Modal({ title, pending, onClose, children }) {
  const ref = useRef(null);
  const titleId = useId();

  useLayoutEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    dialog.querySelector('[data-dialog-focus]')?.focus();

    return () => dialog.close();
  }, []);

  return (
    <dialog
      className="form-dialog"
      ref={ref}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        if (!pending) onClose();
      }}
    >
      <div className="form-dialog__header">
        <h2 id={titleId}>{title}</h2>
        <button
          className="form-dialog__close"
          aria-label="Fechar diálogo"
          type="button"
          disabled={pending}
          onClick={onClose}
        >×</button>
      </div>
      {children}
    </dialog>
  );
}
