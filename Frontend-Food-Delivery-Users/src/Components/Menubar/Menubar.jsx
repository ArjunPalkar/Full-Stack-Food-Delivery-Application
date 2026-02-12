import React, { useContext, useState } from "react";
import "./Menubar.css";
import { assets } from "../../assets/assets";
import { Link, useNavigate } from "react-router-dom";
import { StoreContext } from "../Context/Storecontext";




const Menubar = () => {
  const [active, setActive] = useState("home");

  const { quantities, token, setToken , setQuantities} = useContext(StoreContext);

  const navigate = useNavigate();

  const uniqueItemsInCart = Object.values(quantities).filter(
    (qty) => qty > 0
  ).length;

  const logout = () => {
    localStorage.removeItem("token");
    setToken("");
    setQuantities({});
    navigate("/");
  };

  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary">
      <div className="container-fluid">
        {/* Logo */}
        <Link to="/">
          <img
            src={assets.logo}
            alt="Logo"
            className="mx-4"
            height={48}
            width={48}
          />
        </Link>

        {/* Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Links */}
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link
                to="/"
                onClick={() => setActive("home")}
                className={active === "home" ? "nav-link fw-bold active" : "nav-link"}
              >
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link
                to="/explorefood"
                onClick={() => setActive("explore")}
                className={active === "explore" ? "nav-link fw-bold active" : "nav-link"}
              >
                Explore
              </Link>
            </li>

            <li className="nav-item">
              <Link
                to="/contact"
                onClick={() => setActive("contact")}
                className={active === "contact" ? "nav-link fw-bold active" : "nav-link"}
              >
                Contact Us
              </Link>
            </li>
          </ul>

          {/* Cart + Login */}
          <div className="d-flex align-items-center gap-4">
            <Link to="/cart" className="position-relative">
              <img src={assets.cart} alt="Cart" height={32} width={32} />

              {uniqueItemsInCart > 0 && (
                <span className="badge bg-danger position-absolute top-0 start-100 translate-middle">
                  {uniqueItemsInCart}
                </span>
              )}
            </Link>

            {!token ? (
              <>
                <button
                  className="btn btn-outline-primary"
                  onClick={() => navigate("/login")}
                >
                  Login
                </button>

                <button
                  className="btn btn-outline-success"
                  onClick={() => navigate("/register")}
                >
                  Register
                </button>
              </>
            ) : (
              <div className="dropdown">
                <img
                  src={assets.Profile}
                  alt="Profile"
                  height={35}
                  width={35}
                  className="rounded-circle dropdown-toggle"
                  data-bs-toggle="dropdown"
                  style={{ cursor: "pointer" }}
                />

                <ul className="dropdown-menu dropdown-menu-end">
                  <li>
                    <button
                      className="dropdown-item"
                      onClick={() => navigate("/myorders")}
                    >
                      Orders
                    </button>
                  </li>

                  <li>
                    <button className="dropdown-item" onClick={logout}>
                      Logout
                    </button>
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Menubar;
