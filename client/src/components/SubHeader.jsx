import {Link} from "react-router-dom";

export default function SubHeader({subCategories, category}) {
  let subCategoryLinks;

  if (subCategories) {
    subCategoryLinks = subCategories.map(subCategory => {
      return (
        <li key={subCategory.id}>
          <Link to={`/category/${category}/subcategory/${subCategory.id}`}>{subCategory.name}</Link>
        </li>
      )
    });
  }

  return (
    <header className='sub-header'>
      <nav className='sub-category-nav'>
        <ul>
          {subCategoryLinks}
        </ul>
      </nav>
    </header>
  )
}