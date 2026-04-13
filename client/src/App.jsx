import {Header} from './components/Header.jsx';
import {Route, Routes} from "react-router-dom";
import HomeView from "./components/HomeView.jsx";
import ProductView from "./components/ProductView.jsx";
import CategoryView from "./components/CategoryView.jsx";
import {useState} from "react";
import ShoppingCartView from "./components/ShoppingCartView.jsx";
import OrderView from "./components/OrderView.jsx";

export default function App() {
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);

  const handleAddToCartClick = (product) => {
    setCart(prevCart => [...prevCart, product])
  }

  const handleAddToOrdersClick = (order) => {
    setOrders(prevOrders => [...prevOrders, order])
    setCart([]);
  }

  return (
    <>
      <Header />
      <Routes>
        <Route path='/' element={<HomeView />} />
        <Route path='/product/:id' element={<ProductView handleAddToCartClick={handleAddToCartClick}/>} />
        <Route path='/category/:category' element={<CategoryView />} />
        <Route path='/category/:category/subcategory/:subcategoryId' element={<CategoryView />} />
        <Route path='/orders' element={<OrderView orders={orders} /> }/>
        <Route path='/shopping-cart' element={<ShoppingCartView cartItems={cart} onCheckoutClick={handleAddToOrdersClick}/>} />
      </Routes>
    </>
  );
}