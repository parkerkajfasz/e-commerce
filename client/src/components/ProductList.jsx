import {ProductCard} from "./ProductCard.jsx";

export function ProductList({products}) {
  const productList = products.map(product => {
    return <ProductCard key={product.id} product={product} />
  });
  return (
    <div className='product-list-container'>
      {productList}
    </div>
  )
}