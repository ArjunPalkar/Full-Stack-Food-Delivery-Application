import React, { useContext } from "react";
import "./Cart.css";
import { Link, useNavigate } from "react-router-dom";
import { StoreContext } from "../../Components/Context/Storecontext";

export const Cart = () => {
  const navigate = useNavigate();
  const {
    foodList,
    increaseQty,
    decreaseQty,
    quantities,
    removeFromCart,
  } = useContext(StoreContext);

  const cartItems = foodList.filter((food) => quantities[food.id] > 0);

  const subtotal = cartItems.reduce(
    (acc, food) => acc + food.price * quantities[food.id],
    0
  );

  const shipping = subtotal === 0 ? 0 : 10;
  const tax = subtotal * 0.1;
  const total = subtotal + shipping + tax;

  return (
    <div className="container py-5">
      <h1 className="mb-5">Your Shopping Cart</h1>

      <div className="row">
        <div className="col-lg-8">
          {cartItems.length === 0 ? (
            <h4 className="text-muted">Your cart is empty</h4>
          ) : (
            cartItems.map((food) => (
              <div
                key={food.id}
                className="card mb-3 p-3 d-flex flex-row align-items-center justify-content-between"
              >
                <div className="d-flex align-items-center gap-3">
                  <img
                    src={food.imageUrl}
                    alt={food.name}
                    width={80}
                    height={80}
                    style={{ objectFit: "cover", borderRadius: "10px" }}
                  />

                  <div>
                    <h6 className="mb-1">{food.name}</h6>
                    <p className="mb-0">Rs {food.price}</p>
                  </div>
                </div>

                <div className="d-flex align-items-center gap-2">
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => decreaseQty(food.id)}
                  >
                    <i className="bi bi-dash-circle"></i>
                  </button>

                  <span className="fw-bold">{quantities[food.id]}</span>

                  <button
                    className="btn btn-success btn-sm"
                    onClick={() => increaseQty(food.id)}
                  >
                    <i className="bi bi-plus-circle"></i>
                  </button>
                </div>

                <strong>
                  Rs {food.price * quantities[food.id]}
                </strong>

                <button
                  className="btn btn-outline-danger btn-sm"
                  onClick={() => removeFromCart(food.id)}
                >
                  <i className="bi bi-trash"></i>
                </button>
              </div>
            ))
          )}

          <div className="text-start mt-4">
            <Link to="/explorefood" className="btn btn-outline-primary">
              <i className="bi bi-arrow-left me-2"></i>
              Continue Shopping
            </Link>
          </div>
        </div>

        <div className="col-lg-4">
          <div className="card cart-summary">
            <div className="card-body">
              <h5 className="card-title mb-4">Order Summary</h5>

              <div className="d-flex justify-content-between mb-3">
                <span>Subtotal</span>
                <span>Rs {subtotal.toFixed(2)}</span>
              </div>

              <div className="d-flex justify-content-between mb-3">
                <span>Shipping</span>
                <span>Rs {shipping.toFixed(2)}</span>
              </div>

              <div className="d-flex justify-content-between mb-3">
                <span>Tax (10%)</span>
                <span>Rs {tax.toFixed(2)}</span>
              </div>

              <hr />

              <div className="d-flex justify-content-between mb-4">
                <strong>Total</strong>
                <strong>Rs {total.toFixed(2)}</strong>
              </div>

              <button
                className="btn btn-primary w-100"
                disabled={cartItems.length === 0} 
                onClick={() => navigate('/order')}
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};