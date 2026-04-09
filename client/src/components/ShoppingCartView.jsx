export default function ShoppingCartView({cartItems}) {
  const cartItemsList = cartItems.map(cartItem => {
    return (
      <div>
        <h3>{cartItem.name}</h3>
        <ul>
          <li>{cartItem.price}</li>
          <li>{cartItem.genre}</li>
        </ul>
      </div>
    )
  });

  if (cartItemsList.length > 0) {
    console.log(cartItemsList);
    return (
      <div>
        <h1>Your Items</h1>
        {cartItemsList}
      </div>
    )
  }

  return (
    <div>
      <h1>Your cart is empty</h1>
    </div>
  )
}