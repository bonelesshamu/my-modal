import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();
  const clickedToPageBtn = (pageName) => {
    navigate(pageName);
  };

  return (
    <div>
      <div className='hookBtnContainer'>
        <h1>Home Page</h1>
        <button onClick={() => clickedToPageBtn('page1')}>useState Page</button>
        <button onClick={() => clickedToPageBtn('page2')}>useEffect Page</button>
      </div>
       {/* ～～～ */}
    </div>
  );
};

export default Home;