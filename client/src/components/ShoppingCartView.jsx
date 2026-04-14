export default function ShoppingCartView({ cartItems, onCheckoutClick }) {
  if (cartItems.length === 0) {
    return (
      <div className='cart-view-container'>
        <p>Your cart is empty.</p>
      </div>
    );
  }

  const totalPrice = cartItems.reduce((acc, item) => acc + item.price, 0);

  return (
    <div className='cart-view-container'>
      <h1>Your Items</h1>

      {cartItems.map(item => (
        <div className='cart-item-container' key={item.id}>
          <img className='cart-item-image' src={item.image} alt={item.name} />
          <div className='cart-item-desc'>
            <h2>{item.name}</h2>
            <h1>${item.price}</h1>
          </div>
        </div>
      ))}

      <button onClick={() => onCheckoutClick(cartItems)}>
        Checkout
      </button>

      <p>{cartItems.length} item(s), ${totalPrice} total.</p>
    </div>
  );
}