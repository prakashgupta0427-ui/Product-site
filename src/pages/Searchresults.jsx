import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom';
import HomeLayout from './layouts/HomeLayout';

const Searchresults = () => {

const {query}= useParams()
const[result, setresult]= useState([])

  useEffect(() => {
    fetch(`https://dummyjson.com/products/search?q=${query}`)
      .then((res) => res.json())
      .then(data => setresult(data.products));
  }, [query]);


    return (
  <>
  <HomeLayout>
    <div className="container-product col-md-12 ">
            {result.map((product) => (
              <div key={product.id} className="product-card mt-3 mb-3">
                <div className="product-img-part">
                  <img src={product.thumbnail} alt={product.title} />
                </div>
                <div className="product-content  ">
                  <p className="product-category fw-bold fs-6">{product.category}</p>
                  <h3 className="product-title fs-5 ">{product.title}</h3>
                  <p className="product-price fw-bold fs-5 ">${product.price}</p>
                   <Link to={`/details/` + product.id}>
                  <p className=""><button className="buy-btn fs-4 ">Buy Now</button></p>
                  </Link>
                </div>
              </div>
            ))}
          </div>
    </HomeLayout>
  </>
  )
}

export default Searchresults