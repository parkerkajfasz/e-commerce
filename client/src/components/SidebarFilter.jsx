export default function SidebarFilter({onRatingFilterClick, onPriceFilterClick, onGenreFilterClick, onRestoreDefaultFiltersClick}) {
  return (
    <aside className='sidebar-filter-container'>
      <h3>Customer Ratings</h3>
      <ul>
        <li onClick={() => onRatingFilterClick(4)}>Rating 4 & Up</li>
      </ul>
      <hr />
      <h3>Price</h3>
      <ul>
        <li onClick={() => onPriceFilterClick(0, 25)}>Under $25</li>
        <li onClick={() => onPriceFilterClick(25, 50)}>$25 to $50</li>
        <li onClick={() => onPriceFilterClick(50, 100)}>$50 to $100</li>
        <li onClick={() => onPriceFilterClick(100, Infinity)}>$100 & Above</li>
      </ul>
      <hr />
      {/*<div className='sidebar-filter-container'>*/}
      {/*  <h3>Price</h3>*/}
      {/*  <ul>*/}
      {/*    <li onClick={() => onPriceFilterClick(0, 25)}>Under $25</li>*/}
      {/*    <li onClick={() => onPriceFilterClick(25, 50)}>$25 to $50</li>*/}
      {/*    <li onClick={() => onPriceFilterClick(50, 100)}>$50 to $100</li>*/}
      {/*    <li onClick={() => onPriceFilterClick(100, Infinity)}>$100 & Above</li>*/}
      {/*  </ul>*/}
      {/*</div>*/}

      {/*<div className='sidebar-filter-container'>*/}
      {/*  <h3>Genre</h3>*/}
      {/*  <ul>*/}
      {/*    <li onClick={() => onGenreFilterClick("Romance")}>Romance</li>*/}
      {/*    <li onClick={() => onGenreFilterClick("Thriller")}>Thriller/Mystery</li>*/}
      {/*    <li onClick={() => onGenreFilterClick("Fantasy")}>Fantasy/Science Fiction</li>*/}
      {/*    <li onClick={() => onGenreFilterClick("History")}>History</li>*/}
      {/*    <li onClick={() => onGenreFilterClick("Philosophy")}>Philosophy</li>*/}
      {/*    <li onClick={() => onGenreFilterClick("Comedy")}>Comedy</li>*/}
      {/*  </ul>*/}
      {/*</div>*/}

      <button onClick={onRestoreDefaultFiltersClick}>Restore Default</button>
    </aside>
  );
}

