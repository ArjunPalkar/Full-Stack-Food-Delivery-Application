import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Sidebar from './Components/Sidebar/sidebar';
import AddFood from './Pages/AddFood/addfood';
import ListFood from './Pages/ListFood/listfood';
import Orders from './Pages/Orders/orders';
import Menubar from './Components/Menubar/menubar';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const App = () => {
  const [sidebarVisble, setSidebarVisble] = useState(true);

  const toggleSidebar = () => {
    setSidebarVisble((prev) => !prev);
  };

  return (
    <div className="d-flex" id="wrapper">
      <Sidebar sidebarVisble={sidebarVisble} />

      <div id="page-content-wrapper">
        <Menubar toggleSidebar={toggleSidebar} />

        {/* Toast should be mounted ONCE */}
        <ToastContainer position="top-right" autoClose={3000} />

        <div className="container-fluid">
          <Routes>
            <Route path="/add" element={<AddFood />} />
            <Route path="/list" element={<ListFood />} />
            <Route path="/orders" element={<Orders />} />
          </Routes>
        </div>
      </div>
    </div>
  );
};

export default App;
