import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { login } from "../Service/authService";
import { StoreContext } from "../Context/Storecontext";
import "./Login.css";

const Login = () => {
  const navigate = useNavigate();
  const { setToken } = useContext(StoreContext);

  const [data, setData] = useState({
    email: "",
    password: "",
  });

  const onChangeHandler = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    try {
      const response = await login(data);

      localStorage.setItem("token", response.token);
      setToken(response.token);

      toast.success("Login successful!");
      navigate("/");
    } catch (error) {
      toast.error(error.message || "Login failed");
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-5">
          <div className="card shadow p-4">
            <h4 className="text-center mb-4">Login</h4>

            <form onSubmit={onSubmitHandler}>
              <input
                type="email"
                name="email"
                className="form-control mb-3"
                placeholder="Email"
                value={data.email}
                onChange={onChangeHandler}
                required
              />

              <input
                type="password"
                name="password"
                className="form-control mb-3"
                placeholder="Password"
                value={data.password}
                onChange={onChangeHandler}
                required
              />

              <button className="btn btn-primary w-100" type="submit">
                Login
              </button>

              <p className="text-center mt-3">
                Don’t have an account? <Link to="/register">Register</Link>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
