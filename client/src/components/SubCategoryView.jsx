import {useParams} from "react-router-dom";
import {useEffect, useState} from "react";
import ProductCatalog from "./ProductCatalog.jsx";

export default function SubCategoryView() {
  const { subcategoryId} = useParams();

  const [ products, setProducts] = useState(null);

  useEffect(() => {
    fetch(`/api/sub-categories/${subcategoryId}/products`)
      .then(response => response.json())
      .then(data => setProducts(data));
  }, [subcategoryId]);

  return (
    <>
      <ProductCatalog products={products} title="Sample title" />
    </>
  )
}