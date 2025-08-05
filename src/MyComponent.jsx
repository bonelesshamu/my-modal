import React from "react";
import { useState, useEffect } from "react";
import ConfirmButton from "./confirmButton";
import { useConfirm } from './ConfirmContext';

function MyComponent() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const confirm = useConfirm();

    const handleOnClick = async () => {
        const result = await confirm({
        title: '削除確認',
        mark: "warning",
        message: '本当に削除しますか？',
        confirmText: '削除する',
        cancelText: 'キャンセル',
        });

        if (result) {
        console.log('削除しました');
        } else {
        console.log('キャンセルされました');
        }
    }

    const handleOnError = async () => {
        const result = await confirm({
        title: 'MSG003002I001',
        mark: "error",
        message: '本当に削除しますか？',
        confirmText: '削除する',
        cancelText: 'キャンセル',
        });

        if (result) {
        console.log('削除しました');
        } else {
        console.log('キャンセルされました');
        }
    }

    const handleOnInfo = async () => {
        const result = await confirm({
        title: '削除確認',
        mark: "information",
        message: '本当に削除しますか？',
        confirmText: '削除する',
        cancelText: 'キャンセル',
        });

        if (result) {
        console.log('削除しました');
        } else {
        console.log('キャンセルされました');
        }
    }

    useEffect(() => {
        fetch("http://localhost:3000")
            .then(response => response.json())
            .then(result => {
                console.dir(result)
                setData(result);
                setLoading(false);
            })
            .catch(error => {
                console.error("データ取得エラー:", error);
                setLoading(false);
            });
    }, []);

    return (
        <div>
            {loading ? <p>読み込み中...</p> : <p>データ: {data?.title}</p>}
            <ConfirmButton mode="warning"/>
            <ConfirmButton mode="information"/>
            <button onClick={handleOnClick}>警告</button>
            <br/>
            <button onClick={handleOnError}>エラー</button>
            <br/>
            <button onClick={handleOnInfo}>情報</button>
            <br/>
        </div>
    );
}

export default MyComponent;