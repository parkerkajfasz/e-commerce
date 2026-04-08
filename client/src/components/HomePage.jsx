import {useEffect, useState} from "react";
import {ProductList} from "./ProductList.jsx";

export default function HomePage() {
  const [products, setProducts] = useState(null);

  useEffect(() => {
    fetch('/api/products')
      .then(response => response.json())
      .then(data => {
        setProducts(data);
        console.log(products);
      });
  }, []);

  return (
    <div>
        {products ? (<ProductList products={products} onProductClick={handleProductClick}/>) : (<p> Products Loading...</p>)}
    </div>
  )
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