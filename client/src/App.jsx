import {Header} from './components/Header.jsx';
import {Route, Routes} from "react-router-dom";
import HomePage from "./components/HomePage.jsx";
import ProductPage from "./components/ProductPage.jsx";
import CategoryPage from "./components/CategoryPage.jsx";

export default function App() {
  return (
    <>
      <Header/>
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/product/:id' element={<ProductPage />} />
        <Route path='/category/:category' element={<CategoryPage />} />
        <Route />
      </Routes>
    </>
  );
}