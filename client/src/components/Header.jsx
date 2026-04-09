import {Link} from "react-router-dom";

export function Header() {
  return (
    <header className='main-header'>
      <h2>E-Commerce App</h2>
      <nav className='category-nav'>
        <ul>
          <li>
            <Link to="/">Home</Link></li>
          <li>
            <Link to="/category/hardcover">Hardcover</Link></li>
          <li>
            <Link to="/category/softcover">Softcover</Link></li>
          <li>
            <Link to="/category/ebooks">eBooks</Link></li>
          <li>
            <Link to="/category/audiobooks">Audiobooks</Link></li>
          <li>
            <Link to="/shopping-cart">
              <img className="cart-image" src='/shopping-cart.png' alt="Cart" />
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  )
}