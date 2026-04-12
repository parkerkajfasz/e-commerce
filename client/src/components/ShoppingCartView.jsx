export default function ShoppingCartView({cartItems}) {
  const cartItemsList = cartItems.map(cartItem => {
    return (
      <div className='cart-item-container'>
        <img className='cart-item-image' src={cartItem.image} alt={cartItem.image}/>
        <div className='cart-item-desc'>
          <h2>{cartItem.name}</h2>
          <h1>${cartItem.price}</h1>
        </div>
      </div>
    )
  });

  if (cartItemsList.length > 0) {
    console.log(cartItemsList);
    return (
      <div className='cart-view-container'>
        <h1>Your Items</h1>
        {cartItemsList}
      </div>
    )
  }

  return (
    <div className='cart-view-container'>
      <h1>Your cart is empty</h1>
    </div>
  )
}