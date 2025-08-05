import React, { createContext, useContext, useState } from 'react';
import ConfirmDialog from './ConfirmDialog';

const ConfirmContext = createContext();

export const useConfirm = () => {
  const context = useContext(ConfirmContext);
  if (!context) throw new Error('useConfirm must be used within ConfirmProvider');
  return context.confirm;
};

export const ConfirmProvider = ({ children }) => {
  const [dialogOptions, setDialogOptions] = useState(null);
  const [resolver, setResolver] = useState(null);

  const confirm = (options) => {
    setDialogOptions(options);
    return new Promise((resolve) => {
      setResolver(() => resolve);
    });
  };

  const handleClose = (result) => {
    setDialogOptions(null);
    if (resolver) resolver(result);
  };

  return (
    <ConfirmContext.Provider value={{ confirm }}>
      {children}
      {dialogOptions && (
        <ConfirmDialog
          open={true}
          title={dialogOptions.title}
          mark={dialogOptions.mark}
          message={dialogOptions.message}
          confirmText={dialogOptions.confirmText}
          cancelText={dialogOptions.cancelText}
          onClose={handleClose}
        />
      )}
    </ConfirmContext.Provider>
  );
};