import React from 'react'

const Productsidebar = () => {
    
  return (
    <div>
         <div className="sticky-sidebar recipebar p-3 shadow-sm rounded border">
        <h5 className="mb-3 unique fw-bolder sidebar-heading">Cuisines</h5>
        <div
          className=" nav-pills "
          id="v-pills-tab"
          role="tablist"
        >
          <button
            onClick={() => onSelectTag("")}
            className="nav-link text-start unique fw-bold"
            data-bs-toggle="pill"
            type="button"
          >
            All Recipes
          </button>
          {tag.map((tag) => (
            <button
            key= {category}
              onClick={() => onSelectTag(category)}
              className="nav-link text-start unique fw-bold py-2"
              data-bs-toggle="pill"
              type="button"
            >
              {category}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Productsidebar