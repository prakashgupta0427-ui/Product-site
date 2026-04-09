import React from "react";
import Adminlayout from "./adminlayouts/Adminlayout";
import HomeLayout from "./layouts/HomeLayout";

const Orders = () => {
  return (
    <div>
      <HomeLayout>
        <Adminlayout>
            <header>
                <h5>Orders</h5>
            </header>
          <div
            className="order-cards"
            style={{
              maxHeight: "500px",
              overflowY: "scroll",
              backgroundColor: " #cfd8f3a5",
            }}
          >
            <div className="card my-3 mx-2" style={{ width: "98%" }}>
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlndpwDalSNF8TzBG6T7kGv73l0IOReNJpKw&s"
                className=" rounded m-2 border"
                alt="..."
                width="150px"
              />
              <div className="card-body">
                <h6 className="">Order Delivered</h6>
                <div className="d-flex  justify-content-between">
                  <p className="fw-semibold text-secondary ">
                    Placed at 28 Mar 2026, 04:46 pm
                  </p>
                  <p className="fw-semibold">$256</p>
                </div>
                <hr />
                <div className="text-center">
                  <a href="" className="text-decoration-none text-dark">
                    Rate Your Order
                  </a>
                </div>
              </div>
            </div>
            <div className="card my-3 mx-2" style={{ width: "98%" }}>
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlndpwDalSNF8TzBG6T7kGv73l0IOReNJpKw&s"
                className=" rounded m-2 border"
                alt="..."
                width="150px"
              />
              <div className="card-body">
                <h6 className="">Order Delivered</h6>
                <div className="d-flex  justify-content-between">
                  <p className="fw-semibold text-secondary ">
                    Placed at 28 Mar 2026, 04:46 pm
                  </p>
                  <p className="fw-semibold">$256</p>
                </div>
                <hr />
                <div className="text-center">
                  <a href="" className="text-decoration-none text-dark">
                    Rate Your Order
                  </a>
                </div>
              </div>
            </div>
            <div className="card my-3 mx-2" style={{ width: "98%" }}>
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlndpwDalSNF8TzBG6T7kGv73l0IOReNJpKw&s"
                className=" rounded m-2 border"
                alt="..."
                width="150px"
              />
              <div className="card-body">
                <h6 className="">Order Delivered</h6>
                <div className="d-flex  justify-content-between">
                  <p className="fw-semibold text-secondary ">
                    Placed at 28 Mar 2026, 04:46 pm
                  </p>
                  <p className="fw-semibold">$256</p>
                </div>
                <hr />
                <div className="text-center">
                  <a href="" className="text-decoration-none text-dark">
                    Rate Your Order
                  </a>
                </div>
              </div>
            </div>
            <div className="card my-3 mx-2" style={{ width: "98%" }}>
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlndpwDalSNF8TzBG6T7kGv73l0IOReNJpKw&s"
                className=" rounded m-2 border"
                alt="..."
                width="150px"
              />
              <div className="card-body">
                <h6 className="">Order Delivered</h6>
                <div className="d-flex  justify-content-between">
                  <p className="fw-semibold text-secondary ">
                    Placed at 28 Mar 2026, 04:46 pm
                  </p>
                  <p className="fw-semibold">$256</p>
                </div>
                <hr />
                <div className="text-center">
                  <a href="" className="text-decoration-none text-dark">
                    Rate Your Order
                  </a>
                </div>
              </div>
            </div>
            <div className="card my-3 mx-2" style={{ width: "98%" }}>
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlndpwDalSNF8TzBG6T7kGv73l0IOReNJpKw&s"
                className=" rounded m-2 border"
                alt="..."
                width="150px"
              />
              <div className="card-body">
                <h6 className="">Order Delivered</h6>
                <div className="d-flex  justify-content-between">
                  <p className="fw-semibold text-secondary ">
                    Placed at 28 Mar 2026, 04:46 pm
                  </p>
                  <p className="fw-semibold">$256</p>
                </div>
                <hr />
                <div className="text-center">
                  <a href="" className="text-decoration-none text-dark">
                    Rate Your Order
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Adminlayout>
      </HomeLayout>
    </div>
  );
};

export default Orders;
