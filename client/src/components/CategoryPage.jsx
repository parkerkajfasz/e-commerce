import {useParams} from "react-router-dom";
import {categoryTitleMap, categoryIdMap} from "../const/category-map.js";
import {useEffect, useState} from "react";
import {ProductList} from "./ProductList.jsx";
import Sidebar from "./Sidebar.jsx";

export default function CategoryPage() {
  const { category } = useParams();
  const categoryTitle = categoryTitleMap[category];
  const categoryId = categoryIdMap[category];

  const [products, setProducts] = useState(null);
  const [filters, setFilters] = useState({
    minRating: 0,
    minPrice: 0,
    maxPrice: Infinity,
    genre: ""
  });

  useEffect(() => {
    fetch(`/api/categories/${categoryId}/products`)
      .then(response => response.json())
      .then(data => {
        setProducts(data);
        console.log(products);
      });
  }, [categoryId]);

  const filteredProducts = products ? products.filter(product => {
    return product.price >= filters.minPrice && product.price <= filters.maxPrice;
  }) : [];

  if (products) {
    return (
      <div className='category-page-container'>
        <Sidebar filters={filters} setFilters={setFilters}/>
        <div>
          <h2>{categoryTitle}</h2>
          <div>
            <ProductList products={filteredProducts} onProductClick={handleProductClick}/>
          </div>
        </div>
      </div>
    )
  }
  return (
    <div className='category-page-container'>
      <div>
        <h2>{categoryTitle}</h2>
        <p>Products loading...</p>
      </div>
    </div>
  )
}

function handleProductClick(id) {
  try {
    fetch(`/api/products/${id}`)
      .then(response => response.json())
      .then((data) => console.log(data));
  } catch (error) {
    console.error("Error fetching product: ", error.message);
    return null;
  }
}