import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react'

function Page1() {
    const navigate = useNavigate();
    const clickedToHomeBtn = () => {
        navigate('/');
    };

    useEffect(() => {
        async function getData(){
            console.log('getData start');
            const url = "http://localhost:3000";
            try {
                const promise = fetch(url);

                promise.then(response => {
                    console.log('getData end');
                    return response.json();
                }).then(data => {
                    console.log("取得したデータ:", data);
                }).catch(error => {
                    console.error("エラー:", error);
                });

                console.log("この行もすぐに実行される");
            } catch (error) {
                console.error(error.message);
            }
        }
        getData()
    }, []);

    return (
        <div className='page1Contaienr'>
            <h1>useState Page</h1>
            <button className='toHomeBtn' onClick={clickedToHomeBtn}>Homeに戻る</button>
        </div>
    );
};

export default Page1;