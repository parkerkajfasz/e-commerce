export function ProductCard({product, onProductClick}) {
  return (
    <div className='product-card-container'>
      <button><img className='product-card-image' src={product.image} alt={product.image} onClick={onProductClick}/></button>
      <p className='product-card-name'>{product.name}</p>
      <p className='product-card-price'>${product.price}</p>
    </div>
  )
}