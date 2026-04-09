import { UserPen } from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    
    <div className="container my-5 sidebar-container" >
      <div className="profile-pic d-flex">
        <UserPen size={50} />
        <div className="">
          <h3>Prakash Gupta</h3>
          <p>+91 7087625428</p>
        </div>
      </div>
      <div className="profile-tags">
        <div className="offer py-3">
          <h5>Offers</h5>
        </div>
        <div className="offer py-3">
          <Link
            to={"/dashboard/orders"}
            className="text-decoration-none text-dark"
          >
            <h5>Orders</h5>
          </Link>
        </div>
        <div className="offer py-3">
          <h5>Customer Support</h5>
        </div>
        <div className="offer py-3">
          <h5>Address</h5>
        </div>
        <div className="offer py-3">
          <h5>Profile</h5>
        </div>
        <div className="logout text-center">
          <button className="btn btn-outline-danger">Logout</button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
