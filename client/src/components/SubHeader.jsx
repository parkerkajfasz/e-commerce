import {Link} from "react-router-dom";

export default function SubHeader({subCategories, category}) {
  if (subCategories.length > 0) {
    return (
      <header className='sub-header'>
        <nav className='sub-category-nav'>
          <ul>
            {
              subCategories.map(subCategory => (
                <li key={subCategory.id}>
                  <Link to={`/category/${category}/subcategory/${subCategory.id}`}>{subCategory.name}</Link>
                </li>
              ))
            }
          </ul>
        </nav>
      </header>
    )
  }
}