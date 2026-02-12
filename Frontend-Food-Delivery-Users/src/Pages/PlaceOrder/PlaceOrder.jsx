import React, { useContext, useState } from 'react';
import './PlaceOrder.css';
import { useNavigate } from 'react-router-dom';
import { StoreContext } from '../../Components/Context/Storecontext';
import axios from 'axios';
import { toast } from 'react-toastify';
import { RAZORPAY_KEY, BASE_URL } from "../../Util/Contants";

const PlaceOrder = () => {
    const navigate = useNavigate();
    const { foodList, quantities, setQuantities, token, cartItems } = useContext(StoreContext);
    
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phoneNumber: "",
        address: "",
        state: "",
        city: "",
        country: "",
        zip: ""
    });

    const [isLoading, setIsLoading] = useState(false);

    const onChangeHandler = (event) => {
        const { name, value } = event.target;
        setFormData(data => ({ ...data, [name]: value }));
    };

    // Calculate cart items from quantities
    const getCartItems = () => {
        return foodList.filter((food) => quantities[food.id] > 0);
    };

    const calculateCartTotal = () => {
        const items = getCartItems();
        const subtotal = items.reduce(
            (acc, food) => acc + food.price * quantities[food.id],
            0
        );
        const shipping = subtotal === 0 ? 0 : 10;
        const tax = subtotal * 0.1;
        const total = subtotal + shipping + tax;
        
        return { subtotal, shipping, tax, total, items };
    };

    const { subtotal, shipping, tax, total, items } = calculateCartTotal();

    const onSubmitHandler = async(event) => {
        event.preventDefault();
        
        if (items.length === 0) {
            toast.error("Your cart is empty!");
            return;
        }

        const orderData = {
            userAddress: `${formData.firstName} ${formData.lastName}, ${formData.address}, ${formData.city}, ${formData.state}, ${formData.country}, ${formData.zip}`,
            phoneNumber: formData.phoneNumber,
            email: formData.email,
            orderedItems: items.map(item => ({
                foodId: item.id,
                quantity: quantities[item.id],
                price: item.price * quantities[item.id],
                category: item.category,
                imageUrl: item.imageUrl,
                description: item.description,
                name: item.name
            })),
            amount: total.toFixed(2),
            orderStatus: "Preparing"
        };

        setIsLoading(true);
        
        try {
            const response = await axios.post(
                `${BASE_URL}/orders/create`, 
                orderData,
                { 
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    } 
                }
            );
            
            if (response.status === 201 && response.data.razorpayOrderId) {
                initiateRazorpayPayment(response.data);
            } else {
                toast.error("Unable to Place Order. Try again!");
            }
        } catch (error) {
            console.error("Order creation error:", error);
            toast.error(error.response?.data?.message || "Unable to Place Order. Try again!");
        } finally {
            setIsLoading(false);
        }
    };

    const initiateRazorpayPayment = (order) => {
        const options = {
            key: RAZORPAY_KEY,
            amount: order.amount * 100, // Razorpay expects amount in paise
            currency: "INR",
            name: "Food Land",
            description: "Food order payment",
            order_id: order.razorpayOrderId,
            handler: async function(razorpayResponse) {
                await verifyPayment(razorpayResponse);
            },
            prefill: {
                name: `${formData.firstName} ${formData.lastName}`,
                email: formData.email,
                contact: formData.phoneNumber
            },
            theme: { color: "#3399cc" },
            modal: {
                ondismiss: async function() {
                    toast.error("Payment Cancelled");
                    await deleteOrder(order.id);
                }
            }
        };

        const rzp = new window.Razorpay(options);
        rzp.open();
    };

    const verifyPayment = async (razorpayResponse) => {
        const paymentData = {
            razorpay_payment_id: razorpayResponse.razorpay_payment_id,
            razorpay_order_id: razorpayResponse.razorpay_order_id,
            razorpay_signature: razorpayResponse.razorpay_signature,
        };

        try {
            const response = await axios.post(
                `${BASE_URL}/orders/verify`, 
                paymentData, 
                {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                }
            );
            
            if (response.status === 200) {
                toast.success("Payment Successful!");
                await clearCart();
                navigate("/myorders");
            } else {
                toast.error("Payment Failed. Try again!");
                navigate("/");
            }
        } catch (error) {
            console.error("Payment verification error:", error);
            toast.error("Payment Failed. Try again!");
        }
    };

    const deleteOrder = async(orderId) => {
        try {
            await axios.delete(
                `${BASE_URL}/orders/${orderId}`,
                {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                }
            );
            toast.info("Order cancelled successfully");
        } catch (error) {
            console.error("Delete order error:", error);
            toast.error("Something went wrong. Contact support!");
        }
    };

    const clearCart = async () => {
        try {
            await axios.delete(
                `${BASE_URL}/cart`,
                {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                }
            );
            // Reset quantities in context
            setQuantities({});
            toast.success("Cart cleared successfully!");
        } catch (error) {
            console.error("Clear cart error:", error);
            toast.error("Error while clearing cart!");
        }
    };

    return (
        <div className="place-order-container py-5">
            <div className="container">
                <h1 className="mb-4 text-center">Place Your Order</h1>
                
                <div className="row">
                    {/* Left Column - Delivery Information */}
                    <div className="col-lg-8">
                        <div className="card mb-4">
                            <div className="card-body">
                                <h5 className="card-title mb-4">Delivery Information</h5>
                                <form onSubmit={onSubmitHandler}>
                                    <div className="row">
                                        <div className="col-md-6 mb-3">
                                            <label htmlFor="firstName" className="form-label">First Name *</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                id="firstName"
                                                name="firstName"
                                                value={formData.firstName}
                                                onChange={onChangeHandler}
                                                required
                                                autoComplete="given-name"
                                            />
                                        </div>
                                        <div className="col-md-6 mb-3">
                                            <label htmlFor="lastName" className="form-label">Last Name *</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                id="lastName"
                                                name="lastName"
                                                value={formData.lastName}
                                                onChange={onChangeHandler}
                                                required
                                                autoComplete="family-name"
                                            />
                                        </div>
                                    </div>
                                    
                                    <div className="row">
                                        <div className="col-md-6 mb-3">
                                            <label htmlFor="email" className="form-label">Email Address *</label>
                                            <input
                                                type="email"
                                                className="form-control"
                                                id="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={onChangeHandler}
                                                required
                                                autoComplete="email"
                                            />
                                        </div>
                                        <div className="col-md-6 mb-3">
                                            <label htmlFor="phoneNumber" className="form-label">Phone Number *</label>
                                            <input
                                                type="tel"
                                                className="form-control"
                                                id="phoneNumber"
                                                name="phoneNumber"
                                                value={formData.phoneNumber}
                                                onChange={onChangeHandler}
                                                required
                                                autoComplete="tel"
                                            />
                                        </div>
                                    </div>
                                    
                                    <div className="mb-3">
                                        <label htmlFor="address" className="form-label">Address *</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            id="address"
                                            name="address"
                                            value={formData.address}
                                            onChange={onChangeHandler}
                                            required
                                            autoComplete="street-address"
                                        />
                                    </div>
                                    
                                    <div className="row">
                                        <div className="col-md-6 mb-3">
                                            <label htmlFor="city" className="form-label">City *</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                id="city"
                                                name="city"
                                                value={formData.city}
                                                onChange={onChangeHandler}
                                                required
                                                autoComplete="address-level2"
                                            />
                                        </div>
                                        <div className="col-md-6 mb-3">
                                            <label htmlFor="state" className="form-label">State *</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                id="state"
                                                name="state"
                                                value={formData.state}
                                                onChange={onChangeHandler}
                                                required
                                                autoComplete="address-level1"
                                            />
                                        </div>
                                    </div>
                                    
                                    <div className="row">
                                        <div className="col-md-6 mb-3">
                                            <label htmlFor="country" className="form-label">Country *</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                id="country"
                                                name="country"
                                                value={formData.country}
                                                onChange={onChangeHandler}
                                                required
                                                autoComplete="country"
                                            />
                                        </div>
                                        <div className="col-md-6 mb-3">
                                            <label htmlFor="zip" className="form-label">ZIP Code *</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                id="zip"
                                                name="zip"
                                                value={formData.zip}
                                                onChange={onChangeHandler}
                                                required
                                                autoComplete="postal-code"
                                            />
                                        </div>
                                    </div>
                                    
                                    <button 
                                        type="submit" 
                                        className="btn btn-primary w-100 mt-3"
                                        disabled={isLoading || items.length === 0}
                                    >
                                        {isLoading ? (
                                            <>
                                                <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                                                Processing...
                                            </>
                                        ) : (
                                            `Place Order - Rs ${total.toFixed(2)}`
                                        )}
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                    
                    {/* Right Column - Order Summary */}
                    <div className="col-lg-4">
                        <div className="card order-summary">
                            <div className="card-body">
                                <h5 className="card-title mb-4">Order Summary</h5>
                                
                                {/* Cart Items */}
                                <div className="order-items mb-4">
                                    {items.length === 0 ? (
                                        <p className="text-muted text-center">Your cart is empty</p>
                                    ) : (
                                        items.map((food) => (
                                            <div key={food.id} className="order-item mb-3">
                                                <div className="d-flex justify-content-between align-items-center">
                                                    <div className="d-flex align-items-center gap-2">
                                                        <img
                                                            src={food.imageUrl}
                                                            alt={food.name}
                                                            width={50}
                                                            height={50}
                                                            className="order-item-img"
                                                        />
                                                        <div>
                                                            <h6 className="mb-0">{food.name}</h6>
                                                            <small className="text-muted">Qty: {quantities[food.id]}</small>
                                                        </div>
                                                    </div>
                                                    <span className="fw-bold">
                                                        Rs {(food.price * quantities[food.id]).toFixed(2)}
                                                    </span>
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </div>
                                
                                {/* Price Breakdown */}
                                <div className="price-breakdown">
                                    <div className="d-flex justify-content-between mb-2">
                                        <span>Subtotal</span>
                                        <span>Rs {subtotal.toFixed(2)}</span>
                                    </div>
                                    <div className="d-flex justify-content-between mb-2">
                                        <span>Shipping</span>
                                        <span>Rs {shipping.toFixed(2)}</span>
                                    </div>
                                    <div className="d-flex justify-content-between mb-2">
                                        <span>Tax (10%)</span>
                                        <span>Rs {tax.toFixed(2)}</span>
                                    </div>
                                    <hr className="my-3" />
                                    <div className="d-flex justify-content-between mb-3">
                                        <strong>Total</strong>
                                        <strong className="text-primary">Rs {total.toFixed(2)}</strong>
                                    </div>
                                </div>
                                
                                {/* Back to Cart Button */}
                                <button
                                    className="btn btn-outline-secondary w-100 mb-2"
                                    onClick={() => navigate('/cart')}
                                >
                                    <i className="bi bi-arrow-left me-2"></i>
                                    Back to Cart
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PlaceOrder;