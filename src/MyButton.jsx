import { useState } from 'react'
import './MyButton.css'

export default function MyButton() {
  const [count, setCount] = useState(0)
  const user = {
    name: 'Hedy Lamarr',
    imageUrl: 'https://i.imgur.com/yXOvdOSs.jpg',
    imageSize: 90,
  };
  const products = [
    { title: 'Cabbage', isFruit: false, id: 1 },
    { title: 'Garlic', isFruit: false, id: 2 },
    { title: 'Apple', isFruit: true, id: 3 },
  ];

  return (
    <>
      <h1>MyButton</h1>
      <button onClick={() => setCount((count) => count + 1)}>
        count is {count}
      </button>
      <br />
      <img
        className="avatar"
        src={user.imageUrl}
        alt={'Photo of ' + user.name}
        style={{
          width: user.imageSize,
          height: user.imageSize
        }}
      />
      <ul>{products.map(product =>
        <li key={product.id}
        style={{
          color: product.isFruit ? 'magenta' : 'darkgreen'
        }}
        >
          {product.title}
        </li>
      )}</ul>
    </>
  );
}
