import {useEffect, useState} from 'react';
import {Header} from './components/Header.jsx';
import {ProductGrid} from './components/ProductGrid.jsx'

export default function App() {
  const [products, setProducts] = useState(null);

  useEffect(() => {
    fetch('/api/products')
      .then(response => response.json())
      .then(data => setProducts(data))
      .then(() => console.log(products));
  }, []);

  return (
    <>
      <Header/>
      <main>
        {products ? (<ProductGrid products={products} onProductClick={handleProductClick}/>) : (<p> Products Loading...</p>)}
      </main>
    </>
  );
}

function handleProductClick(id) {
  try {
    fetch(`/api/products/${id}`)
      .then(response => response.json())
      .then((data) => console.log(data));
  } catch (error) {
    console.error("Error fetching product: ", error.message);
    return null;
  }
}