import {useState} from "react";
import SidebarFilter from "./SidebarFilter.jsx";
import {ProductList} from "./ProductList.jsx";

export default function ProductCatalog({products, title}) {
  const [filters, setFilters] = useState({
    minRating: 0,
    minPrice: 0,
    maxPrice: Infinity,
    genre: ""
  });

  /**
   * If selected filter is already set, that means its "on" and needs to be toggled "off" (reset to its default value)
   */
  const handleRatingFilterClick = (minRating) => {
    setFilters({
      ...filters,
      minRating: minRating === filters.minRating ? 0 : minRating
    });
    // setFilters(prevFilters => ({
    //   ...prevFilters,
    //   minRating: minRating === prevFilters.minRating ? 0 : minRating
    // }));
  };

  const handlePriceFilterClick = (minPrice, maxPrice) => {
    setFilters({
      ...filters,
      minPrice: minPrice === filters.minPrice ? 0 : minPrice,
      maxPrice: maxPrice === filters.maxPrice ? Infinity : maxPrice
    })
    // setFilters(prevFilters => ({
    //   ...prevFilters,
    //   minPrice: minPrice === prevFilters.minPrice ? 0 : minPrice,
    //   maxPrice: maxPrice === prevFilters.maxPrice ? Infinity : maxPrice
    // }));
  }

  const handleGenreFilterClick = (genre) => {
    setFilters({
      ...filters,
      genre: genre === filters.genre ? "" : genre
    });
    // setFilters(prevFilters => ({
    //   ...prevFilters,
    //   genre: genre === prevFilters.genre ? "" : genre
    // }));
  }

  const handleRestoreDefaultFiltersClick = () => {
    setFilters({
      minRating: 0,
      minPrice: 0,
      maxPrice: Infinity,
      genre: ""
    });
  }

  const filteredProducts = products ? products.filter(product => {
    return product.rating >= filters.minRating &&
           product.price >= filters.minPrice &&
           product.price <= filters.maxPrice &&
           (product.genre === filters.genre || filters.genre === "")
  }) : [];

  if (products) {
    return (
      <div className='category-page-container'>
        <SidebarFilter
          onRatingFilterClick={handleRatingFilterClick}
          onPriceFilterClick={handlePriceFilterClick}
          onGenreFilterClick={handleGenreFilterClick}
          onRestoreDefaultFiltersClick={handleRestoreDefaultFiltersClick}
        />
        <div>
          <h2>{title}</h2>
          <div>
            <ProductList products={filteredProducts} />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className='category-page-container'>
      <div>
        <h2>{title}</h2>
        <p>Products loading...</p>
      </div>
    </div>
  )
}