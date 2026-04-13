export default function ShoppingCartView({cartItems, onCheckoutClick}) {
  const cartItemsList = cartItems.map(cartItem => {
    return (
      <div className='cart-item-container' key={cartItem.id}>
        <img className='cart-item-image' src={cartItem.image} alt={cartItem.image}/>
        <div className='cart-item-desc'>
          <h2>{cartItem.name}</h2>
          <h1>${cartItem.price}</h1>
        </div>
      </div>
    )
  });

  if (cartItemsList.length > 0) {
    const totalPrice = cartItems.reduce((accumulator, cartItem) => {
      return accumulator + cartItem.price;
    }, 0);

    return (
      <div className='cart-view-container'>
        <h1>Your Items</h1>
        {cartItemsList}
        <button onClick={() => onCheckoutClick(cartItems)}>Checkout</button>
        <p>{cartItemsList.length} item(s), ${totalPrice} total.</p>
      </div>
    )
  }

  return (
    <div className='cart-view-container'>
      <h1>Your cart is empty</h1>
    </div>
  )
}