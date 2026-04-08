import {ProductCard} from "./ProductCard.jsx";

export function ProductList({products, onProductClick}) {
  const productsList = products.map(product => {
    return <ProductCard key={product.id} product={product} onProductClick={() => onProductClick(product.id)}/>
  });
  return (
    <div className='products-container'>
      {productsList}
    </div>
  )
}