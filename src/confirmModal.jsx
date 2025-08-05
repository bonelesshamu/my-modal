import { useEffect, useRef } from 'react';
import './confirmModal.css';
import { IoMdWarning } from "react-icons/io";
import { IoIosInformationCircle } from "react-icons/io";

export default function ConfirmModal({ mark, message, onConfirm, onCancel }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    if (dialogRef.current && !dialogRef.current.open) {
      dialogRef.current.showModal();
    }
  }, []);

  return (
    <dialog ref={dialogRef} className="confirm-dialog">
      <div className="confirm-header">
        {mark === "warning" ? <IoMdWarning className="confirm-icon" /> : <IoIosInformationCircle className="confirm-icon" />}
        <p className="confirm-message">{message}</p>
      </div>
      <div className="confirm-buttons">
        <button className="ok-button" onClick={onConfirm}>OK</button>
        {mark === "warning" && <button className="cancel-button" onClick={onCancel}>キャンセル</button>}
      </div>
    </dialog>
 );

}