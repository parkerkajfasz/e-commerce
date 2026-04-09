import {useParams} from "react-router-dom";
import {useEffect, useState} from "react";

export default function ProductView({handleAddToCartClick}) {
  const { id } = useParams();
  const [product, setProduct] = useState(null);


  useEffect(() => {
    fetch(`/api/products/${id}`)
      .then(response => response.json())
      .then(data => {
        setProduct(data);
        console.log(product);
      })
  }, []);

  if (product) {
    return (
      <ProductItem product={product} onAddToCartClick={handleAddToCartClick}/>
    )
  }
  return (
    <p>Product loading...</p>
  )
}

function ProductItem({product, onAddToCartClick}) {
  return (
    <div>
      <p>{product.name}</p>
      <p>{product.price}</p>
      <p>{product.rating}</p>
      <p>{product.genre}</p>
      <button onClick={() => onAddToCartClick(product)}>Add to Cart</button>
    </div>
  )
}