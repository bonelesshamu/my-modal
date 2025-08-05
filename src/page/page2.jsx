import { useNavigate } from 'react-router-dom';

function Page2() {
    const navigate = useNavigate();
    const clickedToHomeBtn = () => {
        navigate('/');
    };

    return (
        <div className='page1Contaienr'>
            <h1>useEffect Page</h1>
            <button className='toHomeBtn' onClick={clickedToHomeBtn}>Homeに戻る</button>
        </div>
    );
};

export default Page2;