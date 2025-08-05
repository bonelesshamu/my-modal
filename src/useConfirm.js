import { useState, useCallback } from 'react';

export default function useConfirm() {
  const [confirmState, setConfirmState] = useState({
    isOpen: false,
    resolve: null,
    reject: null,
  });

  const confirm = useCallback(() => {
    return new Promise((resolve, reject) => {
      setConfirmState({ isOpen: true, resolve, reject });
    }).then(() => true, () => false);
  }, []);

  const reset = useCallback(() => {
    setConfirmState({ isOpen: false, resolve: null, reject: null });
  }, []);

  return {
    ...confirmState,
    confirm,
    reset,
  };
}