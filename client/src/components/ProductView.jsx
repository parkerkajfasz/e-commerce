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
    <div className='product-view-container'>
      <img className='product-view-image' src={product.image} alt={product.image}/>
      <div className='product-info-container'>
        <div>
          <h1>{product.name}</h1>
          <p>{product.description}</p>
          <hr />
          <p>Rating: {product.rating}</p>
        </div>
        <div>
          <h1>${product.price}</h1>
          <hr />
          <button onClick={() => onAddToCartClick(product)}>Add to Cart</button>
        </div>
      </div>
    </div>
  )
}