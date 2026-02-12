import { Link } from "react-router-dom";
import { useContext } from "react";
import { StoreContext } from "../Context/Storecontext";
import "./FoodItems.css"

export const FoodItems = ({ id, name, description, imageUrl, price }) => {
  if (!id) return null;

  const { increaseQty, decreaseQty, quantities } = useContext(StoreContext);
  const quantity = quantities ? quantities[id] || 0 : 0;

  return (
    <div className="col-12 col-sm-6 col-md-4 col-lg-3 mb-4">
      <div className="food-card">
        <div className="food-image-container">
          <Link to={`/food/${id}`}>
            <img
              src={imageUrl || "/default-food.jpg"}
              className="food-image"
              alt={name}
            />
          </Link>
          <div className="food-tag">
            
          </div>
          {quantity > 0 && (
            <div className="quantity-badge">
              <span className="badge-count">{quantity}</span>
            </div>
          )}
        </div>

        <div className="food-card-body">
          <div className="food-header">
            <h3 className="food-name">{name}</h3>
           
          </div>
          
          <p className="food-description">{description}</p>
          
          <div className="food-price-section">
            <span className="food-price">₹{price}</span>
            <span className="food-original-price">₹{Math.round(price * 1.3)}</span>
            
          </div>

          <div className="food-delivery-info">
            
          
          </div>
        </div>

        <div className="food-card-footer">
          {quantity > 0 ? (
            <div className="food-actions">
              <div className="quantity-controls">
                <button
                  className="quantity-btn decrease"
                  onClick={() => decreaseQty(id)}
                  aria-label="Decrease quantity"
                >
                  <i className="bi bi-dash-lg"></i>
                </button>
                
                <span className="quantity-display">{quantity}</span>
                
                <button
                  className="quantity-btn increase"
                  onClick={() => increaseQty(id)}
                  aria-label="Increase quantity"
                >
                  <i className="bi bi-plus-lg"></i>
                </button>
              </div>
              
              <Link to={`/food/${id}`} className= "view-food-btn btn btn-outline-tomato" >
                <i className="bi bi-eye me-1"></i> View
              </Link>
            </div>
          ) : (
            <div className="food-actions">
              <Link to={`/food/${id}`} className="view-food-btn btn btn-outline-tomato">
                <i className="bi bi-eye me-1"></i> View Details
              </Link>
              
              <button
                className="add-to-cart-btn btn btn-tomato"
                onClick={() => increaseQty(id)}
              >
                <i className="bi bi-cart-plus me-1"></i> Add
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};