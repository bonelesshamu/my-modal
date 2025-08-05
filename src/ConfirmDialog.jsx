import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
} from '@mui/material';
import { IoMdWarning } from "react-icons/io";
import { IoIosInformationCircle } from "react-icons/io";
import './confirmModal.css';

const ConfirmDialog = ({
  open,
  title = '確認',
  mark,
  message,
  confirmText = 'OK',
  cancelText = 'キャンセル',
  onClose,
}) => {
  return (
    // <Dialog open={open} onClose={() => onClose(false)}>
    //   <DialogTitle>{title}</DialogTitle>
    //   <DialogContent>
    //     <DialogContentText>{message}</DialogContentText>
    //   </DialogContent>
    //   <DialogActions>
    //     <Button onClick={() => onClose(false)}>{cancelText}</Button>
    //     <Button onClick={() => onClose(true)} variant="contained" color="primary" autoFocus>
    //       {confirmText}
    //     </Button>
    //   </DialogActions>
    // </Dialog>
    <dialog className="confirm-dialog" open={open} onClose={() => onClose(false)}>
      <div className="confirm-header">
        {mark === "warning" ? <IoMdWarning className="confirm-icon" /> : <IoIosInformationCircle className="confirm-icon" />}
        <p className="confirm-title">{title}</p>
      </div>
      <div className="confirm-texts">
        <p className="confirm-message">{message}</p>
      </div>
      <div className="confirm-buttons">
        <button className="ok-button" onClick={() => onClose(false)}>OK</button>
        {mark === "warning" || <button className="cancel-button" onClick={() => onClose(true)}>キャンセル</button>}
      </div>
    </dialog>
  );
};

export default ConfirmDialog;