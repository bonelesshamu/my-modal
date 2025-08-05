import { useCallback } from 'react';
import useConfirm from './useConfirm';
import ConfirmModal from './confirmModal';

export default function ConfirmButton(mode) {
  const { isOpen, resolve, reject, confirm, reset } = useConfirm();

  const handleClick = useCallback(async () => {
    const result = await confirm();
    if (result) {
      alert('OKが押されました');
    } else {
      alert('キャンセルされました');
    }
    reset();
  }, [confirm, reset]);

  return (
    <>
      <button onClick={handleClick}>確認</button>
      {isOpen && (
        <ConfirmModal
          mark={mode}
          message="気の向くまま？"
          onConfirm={() => {
            resolve?.();
          }}
          onCancel={() => {
            reject?.();
          }}
        />
      )}
    </>
  );
}