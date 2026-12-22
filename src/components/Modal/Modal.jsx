import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import css from './Modal.module.css';

// Closes on the X button, a click on the backdrop and the Escape key
export default function Modal({ onClose, title, children }) {
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const onBackdropClick = (event) => {
    if (event.target === event.currentTarget) onClose();
  };

  return createPortal(
    <div className={css.backdrop} onClick={onBackdropClick}>
      <div className={css.modal} role="dialog" aria-modal="true" aria-label={title}>
        <button className={css.close} type="button" onClick={onClose} aria-label="Close">
          <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
            <path d="M2 2l12 12M14 2L2 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
        {title && <h2 className={css.title}>{title}</h2>}
        {children}
      </div>
    </div>,
    document.body,
  );
}
