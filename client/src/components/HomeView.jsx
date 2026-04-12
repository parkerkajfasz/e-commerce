import {useEffect, useState} from "react";
import {ProductList} from "./ProductList.jsx";
import { CATEGORY_SIZE, SUBCATEGORY_SIZE} from "../const/category-sizes.js";

export default function HomeView() {
  const [products, setProducts] = useState(null);

  useEffect(() => {
    fetch('/api/products')
      .then(response => response.json())
      .then(data => setProducts(data));
  }, []);

  if (products) {
    const highestRatedList = getHighestRatingList(products);
    const rndCategoryList = getRandomCategoryList(products);
    const rndSubcategoryList = getRandomSubcategoryList(products);

    return (
      <main className='home-view-container'>
        <div className='home-view-section'>
          <h1>Highest Rated</h1>
          <ProductList products={highestRatedList} />
        </div>
        <div className='home-view-section'>
          <h1>{rndCategoryList[0].category_name}</h1>
          <ProductList products={rndCategoryList} />
        </div>
        <div className='home-view-section'>
          <h1>{rndSubcategoryList[0].sub_category_name}</h1>
          <ProductList products={rndSubcategoryList} />
        </div>
      </main>
    )
  }

  return (
    <main>
      <p>Products loading...</p>
    </main>
  )
}

function getHighestRatingList(products) {
  return products
    .filter(product => product.rating > 4)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 5);
}

function getRandomCategoryList(products) {
  let categoryList = [];

  const rndCategoryId = Math.floor(Math.random() * CATEGORY_SIZE) + 1;
  for (const product of products) {
    if (product.category_id === rndCategoryId) {
      categoryList.push(product);
    }

    if (categoryList.length === 5) break;
  }
  return categoryList;
}

function getRandomSubcategoryList(products) {
  let subcategoryList = [];

  const rndSubcategoryId = Math.floor(Math.random() * SUBCATEGORY_SIZE) + 1;
  for (const product of products) {
    if (product.sub_category_id === rndSubcategoryId) {
      subcategoryList.push(product);
    }

    if (subcategoryList.length === 5) break;
  }
  return subcategoryList;
}