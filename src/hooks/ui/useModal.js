import useUIStore from '../../stores/ui/uiStore';

export const useModal = (modalName) => {
  const { modals, openModal, closeModal } = useUIStore();
  const isOpen = modals[modalName] || false;

  return {
    isOpen,
    open: () => openModal(modalName),
    close: () => closeModal(modalName),
  };
};

