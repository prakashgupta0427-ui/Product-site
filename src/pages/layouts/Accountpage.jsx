import React, { useEffect, useState } from "react";
import Adminlayout from "../adminlayouts/Adminlayout";
import Header from "./Header";
import { Smile } from "lucide-react";

const Accountpage = () => {
  const [user, setuser] = useState({});
  let userid = localStorage.getItem("userid");

  useEffect(() => {
    fetch(`https://dummyjson.com/users/${userid}`)
      .then((res) => res.json())
      .then((res) => setuser(res));
  }, []);

  console.log(user);
  return (
    <div>
      <Header />
      <Adminlayout>
        <div>
          <div className="col-md-7 col-lg-8 mt-5 ms-5">
            <h4 className="mb-3">
              Hey! <Smile /> Prakash Gupta
            </h4>
            <form className="needs-validation">
              <div className="row g-3">
                <div className="col-sm-6">
                  <label htmlFor="firstName" className="form-label fs-5">
                    First name
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="firstName"
                    defaultValue={user.firstName || ""}
                  />
                  <div className="invalid-feedback">
                    Valid first name is required.
                  </div>
                </div>
                <div className="col-sm-6">
                  <label htmlFor="lastName" className="form-label fs-5">
                    Last name
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="lastName"
                    defaultValue={user.lastName || ""}
                  />
                  <div className="invalid-feedback">
                    Valid last name is required.
                  </div>
                </div>
                <div className="col-12">
                  <label htmlFor="username" className="form-label fs-5">
                    Username
                  </label>
                  <div className="input-group has-validation">
                    <input
                      type="text"
                      className="form-control"
                      id="username"
                      placeholder="Username"
                      defaultValue={user.username || ""}
                    />
                    <div className="invalid-feedback">
                      Your username is required.
                    </div>
                  </div>
                </div>
                <div className="col-12">
                  <label htmlFor="email" className="form-label fs-5">
                    Email
                    <span className="text-body-secondary">(Optional)</span>
                  </label>
                  <input
                    type="email"
                    className="form-control"
                    id="email"
                    placeholder="you@example.com"
                    defaultValue={user.email || ""}
                  />
                  <div className="invalid-feedback">
                    Please enter a valid email address for shipping updates.
                  </div>
                </div>
                <div className="col-12">
                  <label htmlFor="address" className="form-label fw-semibold fs-5">
                    Address
                  </label><br />
                 <div className="address d-flex">
                  <p className="fw-semibold address-account">Address: </p>
                  <input
                    type="text"
                    className="form-control ms-2"
                    id="address"
                    placeholder="1234 Main St"
                    defaultValue={user.address?.address || ""}
                  /> 
                    <p className="fw-semibold address-account ms-2">City: </p>
                   <input
                    type="text"
                    className="form-control ms-2"
                    id="address"
                    placeholder="1234 Main St"
                    defaultValue={user.address?.city || ""}
                  />
                  </div>
                  <div className="invalid-feedback">
                    Please enter your shipping address.
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>
      </Adminlayout>
    </div>
  );
};

export default Accountpage;
