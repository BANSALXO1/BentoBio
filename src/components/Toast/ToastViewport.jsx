import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { dismissToast } from '../../redux/toastSlice';
import Icon from '../Icon/Icon';
import './ToastViewport.css';

function ToastViewport() {
  const toast = useSelector((state) => state.toast.current);
  const dispatch = useDispatch();

  useEffect(() => {
    if (!toast) {
      return undefined;
    }

    const timeout = window.setTimeout(() => {
      dispatch(dismissToast(toast.id));
    }, 4500);

    return () => window.clearTimeout(timeout);
  }, [toast, dispatch]);

  if (!toast) {
    return null;
  }

  const isError = toast.variant === 'error';

  return (
    <div className="toast-viewport" aria-live={isError ? 'assertive' : 'polite'} aria-atomic="true">
      <article className={`toast toast--${toast.variant}`} role={isError ? 'alert' : 'status'}>
        <div className="toast__icon" aria-hidden="true">
          <Icon name={isError ? 'alert' : 'check'} size={14} />
        </div>
        <div className="toast__content">
          <p className="toast__title">{toast.title}</p>
          {toast.message && <p className="toast__message">{toast.message}</p>}
        </div>
        <button className="toast__close" type="button" onClick={() => dispatch(dismissToast(toast.id))} aria-label="Dismiss notification">
          <Icon name="close" size={14} />
        </button>
      </article>
    </div>
  );
}

export default ToastViewport;
