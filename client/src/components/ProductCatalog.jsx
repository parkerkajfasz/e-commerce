import {useState} from "react";
import SidebarFilter from "./SidebarFilter.jsx";
import {ProductList} from "./ProductList.jsx";

export default function ProductCatalog({products, title, subcategoryId}) {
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
          onGenreFilterClick={handleGenreFilterClick}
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