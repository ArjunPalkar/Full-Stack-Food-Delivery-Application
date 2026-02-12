import React from "react";
import { Routes, Route } from "react-router-dom";
import Menubar from "./Components/Menubar/Menubar";

import { Home } from "./Pages/Home/Home";
import { Contact } from "./Pages/Contact/Contact";
import { ExploreFood } from "./Pages/ExploreFood/ExploreFood";
import { FoodDetails } from "./Pages/FoodDetails/FoodDetails";
import { Cart } from "./Pages/Cart/Cart";
import PlaceOrder from "./Pages/PlaceOrder/PlaceOrder";
import Login from "./Components/Login/Login";
import Register from "./Components/Register/Register";
import { ToastContainer, } from "react-toastify";
import MyOrders from "./Pages/MyOrders/MyOrders";


const App = () => {
  return (
    <>
      <Menubar />
      <ToastContainer/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/explorefood" element={<ExploreFood />} />
        {/* Make sure this route is correct */}
        <Route path="/food/:id" element={<FoodDetails />} />
        {/* Add a catch-all route for debugging */}
        <Route path="*" element={<div>Route not found</div>} />

        <Route path="/cart" element={<Cart/>} />
          <Route path="/order" element={<PlaceOrder/>} />
          <Route path="/login" element={<Login/>} />
          <Route path="/register" element={<Register/>} />
          <Route path="/myorders" element={<MyOrders/>} />
      </Routes>
    </>
  );
};

export default App;