import {Link} from "react-router-dom";

export function ProductCard({product}) {
  return (
    <div className='product-card-container'>
      <Link to={`/product/${product.id}`}>
        <img className='product-card-image' src={product.image} alt={product.image}/>
      </Link>
      <p className='product-card-name'>{product.name}</p>
      <p className='product-card-price'>${product.price}</p>
    </div>
  )
}