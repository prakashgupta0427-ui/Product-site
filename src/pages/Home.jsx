import React from "react";
import HomeLayout from "./layouts/HomeLayout";

const Home = () => {
  return (
    <HomeLayout>
      <div className="page">
        <div className="first-look">
          <p>
            <span>Welcome to Our Mart</span>{" "}
          </p>
          <p className="first-lookup1">Find Your</p>
          <p className="first-lookup">Favorite Products </p>
        </div>

        <div className="container1">
          <img
            src="https://img.freepik.com/free-photo/cosmetic-male-beauty-products-with-display_23-2150435210.jpg?semt=ais_incoming&w=740&q=80"
            alt
            className="image1"
          />
          <img
            src="https://d2v5dzhdg4zhx3.cloudfront.net/web-assets/images/storypages/primary/ProductShowcasesampleimages/JPEG/Product+Showcase-1.jpg"
            alt
            className="image1"
          />
          <img
            src="https://img.freepik.com/premium-psd/skincare-product-sale-poster-template_597316-411.jpg?semt=ais_hybrid&w=740&q=80"
            alt
            className="image1"
          />
          <img
            src="https://m.media-amazon.com/images/I/71qa1cXgV6L.jpg"
            alt
            className="image1"
          />
          <img
            src="https://img.freepik.com/free-photo/black-headphones-digital-device_53876-96805.jpg?semt=ais_rp_50_assets&w=740&q=80"
            alt
            className="image1"
          />
        </div>


        <div className="blackshade">
        <div
          id="carouselExampleAutoplaying"
          className="carousel slide mb-5 home-carousel"
          data-bs-ride="carousel"
        >
          <div className="carousel-inner">
            <div className="carousel-item active">
              <img src="https://www.joomshaper.com/images/2015/12/28/New-Year-Discount.jpg" className="d-block w-100 img-car" alt="..." />
            </div>
            <div className="carousel-item">
              <img src="https://images01.nicepagecdn.com/page/46/15/web-page-design-preview-46151.jpg" className="d-block w-100 img-car" alt="..." />
            </div>
            <div className="carousel-item">
              <img src="https://images.all-free-download.com/images/graphiclarge/fashion_discount_landing_page_template_modern_realistic_shopper_6929745.jpg" className="d-block w-100 img-car" alt="..." />
            </div>
          </div>
          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#carouselExampleAutoplaying"
            data-bs-slide="prev"
          >
            <span className="carousel-control-prev-icon" aria-hidden="true" />
            <span className="visually-hidden">Previous</span>
          </button>
          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#carouselExampleAutoplaying"
            data-bs-slide="next"
          >
            <span className="carousel-control-next-icon" aria-hidden="true" />
            <span className="visually-hidden">Next</span>
          </button>
        </div>
        </div>
       
      </div>
    </HomeLayout>
  );
};

export default Home;
