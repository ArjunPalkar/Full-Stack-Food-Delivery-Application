import React, { useContext, useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { fetchFoodDetails } from "../../Components/Service/Foodservice";
import { StoreContext } from "../../Components/Context/Storecontext";
import "./FoodDetails.css"


export const FoodDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { increaseQty, quantities } = useContext(StoreContext);

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 🔐 Validate ID
    if (!id) {
      toast.error("Invalid food item");
      navigate("/explorefood");
      return;
    }

    const loadFoodDetails = async () => {
      try {
        const foodData = await fetchFoodDetails(id);
        setData(foodData);
      } catch (error) {
        console.error(error);
        toast.error("Failed to load food details");
        navigate("/explorefood");
      } finally {
        setLoading(false);
      }
    };

    loadFoodDetails();
  }, [id, navigate]);

  const handleAddToCart = () => {
    if (!data) return;
    
    increaseQty(data.id);
    toast.success(`Added ${data.name} to cart!`);
  };

  // ⏳ Loading state
  if (loading) {
    return <div className="text-center py-5">Loading...</div>;
  }

  // ❌ No data
  if (!data) {
    return (
      <div className="text-center py-5">
        <h3>Food item not found</h3>
        <button
          className="btn btn-primary mt-3"
          onClick={() => navigate("/explorefood")}
        >
          Back to Menu
        </button>
      </div>
    );
  }

  // Get current quantity in cart
  const currentQuantity = quantities[data.id] || 0;

  return (
    <section className="py-5">
      <div className="container px-4 px-lg-5 my-5">
        <div className="row gx-5 align-items-center">
          
          {/* 🖼 Image */}
          <div className="col-md-6">
            <img
              className="img-fluid rounded"
              src={data.imageUrl || "/default-food.jpg"}
              alt={data.name}
            />
          </div>

          {/* 📄 Details */}
          <div className="col-md-6">
            <span className="badge bg-warning mb-2">
              {data.category}
            </span>

            <h1 className="display-5 fw-bold">{data.name}</h1>

            <h4 className="text-success mb-4">
              Rs {data.price}
            </h4>

            <p className="lead">{data.description}</p>

            

            <div className="d-flex gap-3">
              <button 
                className="btn btn-primary btn-lg"
                onClick={handleAddToCart}
              >
                <i className="bi bi-cart-plus me-2"></i>
                Add to Cart
              </button>

              <button
                className="btn btn-outline-secondary btn-lg"
                onClick={() => navigate("/explorefood")}
              >
                <i className="bi bi-arrow-left me-2"></i>
                Back to Menu
              </button>
            </div>

            {/* View Cart Button */}
            {currentQuantity > 0 && (
              <div className="mt-4">
                <button
                  className="btn btn-success"
                  onClick={() => navigate("/cart")}
                >
                  <i className="bi bi-cart-check me-2"></i>
                  View Cart ({currentQuantity} items)
                </button>
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
};