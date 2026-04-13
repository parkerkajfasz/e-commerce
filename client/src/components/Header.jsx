import {Link} from "react-router-dom";

export function Header() {
  return (
    <header className='main-header'>
      <h2><Link to='/'>E-Commerce Application</Link></h2>
      <nav className='category-nav'>
        <ul>
          <li>
            <Link to="/category/home">Home & Kitchen</Link>
          </li>
          <li>
            <Link to="/category/beauty">Beauty & Personal Care</Link>
          </li>
          <li>
            <Link to="/category/clothing">Clothing</Link>
          </li>
          <li>
            <Link to="/category/books">Books</Link>
          </li>
          <li>
            <Link to="/category/jewelry">Jewelry</Link>
          </li>
          <li>
            <Link to="/orders">Orders</Link>
          </li>
          <li>
            <Link to="/shopping-cart">
              <img className="cart-image" src='/shopping-cart.svg' alt="Cart" />
            </Link>
          </li>
        </ul>

      </nav>
    </header>
  )
}