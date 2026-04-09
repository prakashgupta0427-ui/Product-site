import { BrowserRouter, Route, Routes } from "react-router-dom";
import Products from "./pages/Products.jsx";
import Home from "./pages/Home.jsx";
import Searchresults from "./pages/Searchresults.jsx";
import { Details } from "./pages/Details.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Profile from "./pages/Profile.jsx";
import Orders from "./pages/Orders.jsx";
import Accountpage from "./pages/layouts/Accountpage.jsx";
import Cart from "./pages/Cart.jsx";

export const Router = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/form" element={<Profile />} />
        <Route path="/search/:query" element={<Searchresults />} />
        <Route path="/details/:id" element={<Details />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/dashboard/orders" element={<Orders />} />
        <Route path="/dashboard/accountpage" element={<Accountpage />} />
      </Routes>
    </BrowserRouter>
  );
};
