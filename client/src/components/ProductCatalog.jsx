import {useState} from "react";
import SidebarFilter from "./SidebarFilter.jsx";
import {ProductList} from "./ProductList.jsx";

export default function ProductCatalog({products, subcategoryId}) {
  const [filters, setFilters] = useState({
    minRating: 0,
    minPrice: 0,
    maxPrice: Infinity,
  });

  /**
   * If selected filter is already set, that means its "on" and needs to be toggled "off" (reset to its default value)
   */
  const handleRatingFilterClick = (minRating) => {
    setFilters(prevFilters => ({
      ...prevFilters,
      minRating: minRating === prevFilters.minRating ? 0 : minRating
    }));
  };

  const handlePriceFilterClick = (minPrice, maxPrice) => {
    setFilters(prevFilters => ({
      ...prevFilters,
      minPrice: minPrice === prevFilters.minPrice ? 0 : minPrice,
      maxPrice: maxPrice === prevFilters.maxPrice ? Infinity : maxPrice
    }));
  }

  const handleRestoreDefaultFiltersClick = () => {
    setFilters({
      minRating: 0,
      minPrice: 0,
      maxPrice: Infinity,
    });
  }

  const filteredProducts = products ? products.filter(product => {
    const matchesBaseFilters = product.rating >= filters.minRating &&
      product.price >= filters.minPrice && product.price <= filters.maxPrice;

    const matchesSub = !subcategoryId || product.sub_category_id === parseInt(subcategoryId);
    return matchesBaseFilters && matchesSub;
  }) : [];

  if (products && products.length > 0) {
    const heading = subcategoryId ? "" : products[0].category_name;
    return (
      <main className='main-page-container'>
        <SidebarFilter
          onRatingFilterClick={handleRatingFilterClick}
          onPriceFilterClick={handlePriceFilterClick}
          onRestoreDefaultFiltersClick={handleRestoreDefaultFiltersClick}
        />
        <div className='product-catalog-container'>
          <h1>{heading}</h1>
          <div className='product-list-container'>
            <ProductList products={filteredProducts} />
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className='main-page-container'>
      <div className='product-catalog-container'>
          <p>Products loading...</p>
      </div>
    </main>
  )
}