import {useParams} from "react-router-dom";
import {useEffect, useState} from "react";
import ProductCatalog from "./ProductCatalog.jsx";
import SubHeader from "./SubHeader.jsx";

export default function CategoryView() {
  const { category, subcategoryId } = useParams();

  const [products, setProducts] = useState(null);
  const [subCategories, setSubCategories] = useState(null);

  useEffect(() => {

    fetch(`/api/categories/${category}/products`)
      .then(response => response.json())
      .then(data => setProducts(data));

    fetch(`/api/categories/${category}/sub-categories`)
      .then(response => response.json())
      .then(data => setSubCategories(data));

  }, [category]);

  return (
    <>
      <SubHeader subCategories={subCategories} category={category}/>
      <ProductCatalog products={products} subcategoryId={subcategoryId}/>
    </>
  )
}