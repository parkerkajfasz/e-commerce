import {useParams} from "react-router-dom";
import {categoryTitleMap, categoryIdMap} from "../const/category-map.js";
import {useEffect, useState} from "react";
import ProductCatalog from "./ProductCatalog.jsx";

export default function CategoryView() {
  const { category } = useParams();
  const categoryTitle = categoryTitleMap[category];
  const categoryId = categoryIdMap[category];

  const [products, setProducts] = useState(null);


  useEffect(() => {

    setProducts(null);

    fetch(`/api/categories/${categoryId}/products`)
      .then(response => response.json())
      .then(data => {
        setProducts(data);
        console.log(products);
      });
  }, [categoryId]);

  return (
    <ProductCatalog products={products} title={categoryTitle}/>
  )
}