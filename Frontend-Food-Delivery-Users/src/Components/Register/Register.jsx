import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { registerUser } from "../Service/authService";
import "./Register.css";

const Register = () => {
  const navigate = useNavigate();

  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const onChangeHandler = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    try {
      await registerUser(data);
      toast.success("Registration successful! Please login.");
      navigate("/login");
    } catch (error) {
      toast.error(error.message || "Registration failed");
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-5">
          <div className="card shadow p-4">
            <h4 className="text-center mb-4">Register</h4>

            <form onSubmit={onSubmitHandler}>
              <input
                type="text"
                name="name"
                className="form-control mb-3"
                placeholder="Full Name"
                value={data.name}
                onChange={onChangeHandler}
                required
              />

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
                minLength={6}
                autoComplete="new-password"
                required
              />

              <button className="btn btn-primary w-100" type="submit">
                Register
              </button>

              <p className="text-center mt-3">
                Already have an account? <Link to="/login">Login</Link>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
