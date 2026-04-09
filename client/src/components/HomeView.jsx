import {useEffect, useState} from "react";
import ProductCatalog from "./ProductCatalog.jsx";

export default function HomeView() {
  const [products, setProducts] = useState(null);

  useEffect(() => {
    fetch('/api/products')
      .then(response => response.json())
      .then(data => {
        setProducts(data);
        console.log(products);
      });
  }, []);

  return (
    <ProductCatalog products={products} title="All Products"/>
  )
}