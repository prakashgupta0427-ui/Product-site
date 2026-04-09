import React, { useEffect, useState } from "react";
import HomeLayout from "./layouts/HomeLayout";
import { Link } from "react-router-dom";

const Products = () => {
  const [products, setproducts] = useState([]);
  const [skipcount, setskipcount] = useState(0);
  const [pages, setpages] = useState(0);

  useEffect(() => {
    fetch(`https://dummyjson.com/products?limit=12&skip=${skipcount}`)
      .then((res) => res.json())
      .then((data) => {setproducts(data.products);
       setpages(data.total);});
  }, [skipcount]);
  
  const totalpages =Math.ceil(pages / 12);
  const skipcountpages =Math.floor(skipcount / 12)+1;

  return (
    <div>
      <HomeLayout>
        {/* Main Container */}
        <div className="product-container">
          <div></div>
          <button className="btn-page bg-dark text-white fs-5" onClick={() => { setskipcount(skipcount-12)}}disabled={skipcount === 0}>Previous</button>

          <span className="bg-secondary ms-4 text-white fw-semibold py-1 pages px-1">page {skipcountpages} of{totalpages}</span>
          <button className="ms-4 btn-page bg-dark text-white fs-5" onClick={() => { setskipcount(skipcount+12)}} disabled={skipcount +12 >= pages}>Next</button>
          
            <p className="product-section-title fs-2 fw-bold">Featured Products</p>
          
            <div className="container-product col-md-12 ">
            {products.map((product) => (
              <div key={product.id} className="product-card ">
                <div className="product-img-part">
                  <img src={product.thumbnail} alt={product.title} />
                </div>
                <div className="product-content  ">
                  <p className="product-category fw-bold fs-6">{product.category}</p>
                  <h3 className="product-title fs-5 ">{product.title}</h3>
                  <h3 className=" ">{product.rate}</h3>
                  <p className="product-price fw-bold fs-5 ">${product.price}</p>
                  <Link to={`/details/` + product.id}>
                  <p className=""><button className="buy-btn fs-4 ">Buy Now</button></p>
                  </Link>
                </div>
              </div>
            ))}
          </div>
          
        </div>
      </HomeLayout>
    </div>
  );
};

export default Products;
