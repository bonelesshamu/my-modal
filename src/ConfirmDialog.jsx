import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
} from '@mui/material';
import { IoMdWarning, IoIosInformationCircle } from "react-icons/io";
import { VscError } from "react-icons/vsc";
import './confirmModal.css';

const iconMap = {
  "warning": <IoMdWarning className="confirm-icon-warning" />,
  "error": <VscError className="confirm-icon-error" />,
  "information": <IoIosInformationCircle className="confirm-icon-info" />,
};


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
    <dialog className="confirm-dialog" open={open} onClose={() => onClose(false)}>
      <div className="confirm-header">
        <div className="confirm-icon-wrapper">
          {iconMap[mark] || null}
        </div>
        <div className="confirm-title-wrapper">
          <span className="confirm-title">{title}</span>
        </div>
      </div>
      <div className="confirm-texts">
        <span className="confirm-message">{message}</span>
      </div>
      <div className="confirm-buttons">
        <button className="ok-button" onClick={() => onClose(false)}>OK</button>
        {mark === "warning" || <button className="cancel-button" onClick={() => onClose(true)}>キャンセル</button>}
      </div>
    </dialog>
  );
};

export default ConfirmDialog;