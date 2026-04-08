export default function Sidebar({filters, setFilters}) {
  const setRatingFilter = (minRating) => {
    // if the filter is already "on", toggle it "off" by restore the filter to its default value
    const filterOn = minRating === filters.minRating;

    setFilters({...filters,
      minRating: filterOn ? 0 : minRating});
  }

  const setPriceFilter = (minPrice, maxPrice) => {
    const filterOn = minPrice === filters.minPrice && maxPrice === filters.maxPrice;

    setFilters({...filters,
      minPrice: filterOn ? 0 : minPrice,
      maxPrice: filterOn ? 0 : maxPrice
    });
  }

  const setGenreFilter = (genre) => {
    const filterOn = genre === filters.genre;

    setFilters({...filters,
      genre: filterOn ? 0 : ""});
  }

  const restoreDefaultFilters = () => {
    setFilters({
      minRating: 0,
      minPrice: 0,
      maxPrice: Infinity,
      genre: ""
    });
  }

  return (
    <aside className='sidebar-container'>
      <div>
        <h3>Customer Ratings</h3>
        <ul>
          <li onClick={() => setRatingFilter(4)}>Rating 4 & Up</li>
        </ul>
      </div>
      <div>
        <h3>Price</h3>
        <ul>
          <li onClick={() => setPriceFilter(0, 25)}>Under $25</li>
          <li onClick={() => setPriceFilter(25, 50)}>$25 to $50</li>
          <li onClick={() => setPriceFilter(50, 100)}>$50 to $100</li>
          <li onClick={() => setPriceFilter(100, Infinity)}>$100 & Above</li>
        </ul>
      </div>
      <div>
        <h3>Genre</h3>
        <ul>
          <li onClick={() => setGenreFilter("Romance")}>Romance</li>
          <li onClick={() => setGenreFilter("Thriller")}>Thriller/Mystery</li>
          <li onClick={() => setGenreFilter("Fantasy")}>Fantasy/Science Fiction</li>
          <li onClick={() => setGenreFilter("History")}>History</li>
          <li onClick={() => setGenreFilter("Philosophy")}>Philosophy</li>
          <li onClick={() => setGenreFilter("Comedy")}>Comedy</li>
        </ul>
      </div>
      <div>
        <button onClick={restoreDefaultFilters}>Restore Default</button>
      </div>
    </aside>
  );
}

