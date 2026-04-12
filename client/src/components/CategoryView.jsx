import {useParams} from "react-router-dom";
import {categoryTitleMap, categoryIdMap} from "../const/category-map.js";
import {useEffect, useState} from "react";
import ProductCatalog from "./ProductCatalog.jsx";
import SubHeader from "./SubHeader.jsx";

export default function CategoryView() {
  const { category, subcategoryId } = useParams();
  const categoryTitle = categoryTitleMap[category];
  const categoryId = categoryIdMap[category];

  const [products, setProducts] = useState(null);
  const [subCategories, setSubCategories] = useState(null);

  useEffect(() => {

    fetch(`/api/categories/${categoryId}/products`)
      .then(response => response.json())
      .then(data => setProducts(data));

    fetch(`/api/categories/${categoryId}/sub-categories`)
      .then(response => response.json())
      .then(data => setSubCategories(data));

  }, [categoryId]);

  return (
    <>
      <SubHeader subCategories={subCategories} category={category}/>
      <ProductCatalog products={products} title={categoryTitle} subcategoryId={subcategoryId}/>
    </>
  )
}