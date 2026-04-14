import {ProductCard} from "./ProductCard.jsx";

export function ProductList({products}) {
  if (products.length === 0) {
    return (
      <p>No products found</p>
    )
  }

  return (
    <div className='product-list-container'>
      {products.map(product => <ProductCard key={product.id} product={product} />)}
    </div>
  )
}