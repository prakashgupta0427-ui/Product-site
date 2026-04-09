import { useEffect, useState } from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";
import { Home, Package, Search, ShoppingBag, UserPen } from "lucide-react";

const Header = () => {
  const [query, setquery] = useState("");
  const navigate = useNavigate();
  const handlesearch = () => {
    if (!query) return;
    navigate(`/search/${query}`);
  };

  return (
    <>
      <header>
        <nav className="container-fluid bg-white px-5 border-bottom border-2 py-4">
          <div className="row">
            <div className="col-md-2">
              <div className="logo">
                <Link to="/">
                  <img
                    src="https://static.vecteezy.com/system/resources/thumbnails/022/663/453/small/shopping-bag-logo-icon-design-template-isolated-vector.jpg"
                    width="100"
                    alt=""
                  />
                </Link>
              </div>
            </div>
            <div className="col-md-6 d-flex align-items-center">
              <div className="w-100 position-relative w-full max-w-sm">
                <Search
                  size={20}
                  className="position-absolute start-0 top-50 translate-middle-y ms-3 text-secondary"
                />
                <input
                  value={query}
                  onChange={(e) => setquery(e.target.value)}
                  className="form-control ps-5 py-2 border border-2 border-secondary"
                  placeholder="Try saree kurti search by product code"
                  type="text"
                />
              </div>
              <button
                className=" py-1 bg-black text-white ms-4 searchbtn px-2"
                onClick={handlesearch}
              >
                Search
              </button>
            </div>
            <div className="col-md-4 ps-5">
              <div className="tags">
                <ul className="d-flex align-items-center list-unstyled gap-4">
                  <li>
                    <Home size={50} to="/" />
                    <Link
                      className="text-decoration-none text-dark fs-6"
                      to="/"
                    >
                      Home
                    </Link>
                  </li>
                  <div className="horizontal"></div>
                  <li>
                    <Package size={50} to="/products" />
                    <Link
                      className="text-decoration-none text-dark fs-6"
                      to="/products"
                    >
                      Products
                    </Link>
                  </li>
                  <div className="horizontal"></div>
                  <li>
                    <ShoppingBag size={50} to="/cart" />
                    <Link
                      className="text-decoration-none text-dark fs-6"
                      to="/cart"
                    >
                      <p className="ps-1">Carts</p>
                    </Link>
                  </li>
                  <div className="horizontal"></div>
                  <li>
                    <UserPen size={50} />
                    <Link
                      className="text-decoration-none text-dark fs-6"
                      to={"/form"}
                    >
                      Profile
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </nav>
      </header>

      <Outlet />
    </>
  );
};

export default Header;
