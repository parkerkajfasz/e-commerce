export default function OrderView({ orders }) {
  if (!orders || orders.length === 0) {
    return (
      <div className='cart-view-container'>
        <h1>Your order history is empty</h1>
      </div>
    );
  }

  const ordersList = orders.map((orderArray, orderIndex) => {
    const orderTotal = orderArray.reduce((acc, item) => acc + item.price, 0);

    return (
      <div className='order-container' key={orderIndex}>
        <h2>Order #{orderIndex + 1}</h2>

        <ul className='order-items-list'>
          {orderArray.map((product, productIndex) => (
            <li key={`${orderIndex}-${product.id || productIndex}`}>
              {product.name} - ${product.price}
            </li>
          ))}
        </ul>

        <p><strong>Total: ${orderTotal.toFixed(2)}</strong></p>
        <hr />
      </div>
    );
  });

  return (
    <div className='order-view-container'>
      <h1>Order History</h1>
      {ordersList}
    </div>
  );
}