import {ProductCard} from "./ProductCard.jsx";

export function ProductList({products}) {
  const productsList = products.map(product => {
    return <ProductCard key={product.id} product={product} />
  });
  return (
    <div className='products-container'>
      {productsList}
    </div>
  )
}