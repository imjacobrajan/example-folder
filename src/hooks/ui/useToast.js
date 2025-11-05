import useUIStore from '../../stores/ui/uiStore';

export const useToast = () => {
  const { toasts, addToast, removeToast, clearToasts } = useUIStore();

  const showToast = (message, type = 'info', duration = 3000) => {
    return addToast({
      message,
      type,
      duration,
    });
  };

  const showSuccess = (message, duration = 3000) => {
    return showToast(message, 'success', duration);
  };

  const showError = (message, duration = 3000) => {
    return showToast(message, 'error', duration);
  };

  const showInfo = (message, duration = 3000) => {
    return showToast(message, 'info', duration);
  };

  const showWarning = (message, duration = 3000) => {
    return showToast(message, 'warning', duration);
  };

  return {
    toasts,
    showToast,
    showSuccess,
    showError,
    showInfo,
    showWarning,
    removeToast,
    clearToasts,
  };
};

