import React, { useContext, useEffect, useState } from 'react';
import { StoreContext } from '../../Components/Context/Storecontext';
import { assets } from '../../assets/assets';
import axios from 'axios';
import { toast } from 'react-toastify';
import { BASE_URL } from '../../Util/Contants';
import "./MyOrders.css"

const MyOrders = () => {
    const { token } = useContext(StoreContext);
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);

    const fetchOrders = async () => {
        setLoading(true);
        try {
            const response = await axios.get(
                `${BASE_URL}/orders`,
                { 
                    headers: {
                        "Authorization": `Bearer ${token}`
                    } 
                }
            );
            setData(response.data);
        } catch (error) {
            console.error("Error fetching orders:", error);
            toast.error("Unable to fetch orders");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (token) {
            fetchOrders();
        }
    }, [token]);

    const getStatusColor = (status) => {
        switch(status.toLowerCase()) {
            case 'preparing': return 'text-warning';
            case 'out for delivery': return 'text-info';
            case 'delivered': return 'text-success';
            case 'cancelled': return 'text-danger';
            default: return 'text-secondary';
        }
    };

    const formatItems = (items) => {
        if (!items || items.length === 0) return "No items";
        return items.map((item, index) => {
            const separator = index === items.length - 1 ? "" : ", ";
            return `${item.name} x ${item.quantity}${separator}`;
        }).join("");
    };

    return (
        <div className='container py-5'>
            <div className='row justify-content-center'>
                <div className="col-12">
                    <div className="card shadow">
                        <div className="card-header bg-primary text-white">
                            <h4 className="mb-0">My Orders</h4>
                        </div>
                        
                        <div className="card-body">
                            {loading ? (
                                <div className="text-center py-5">
                                    <div className="spinner-border text-primary" role="status">
                                        <span className="visually-hidden">Loading...</span>
                                    </div>
                                    <p className="mt-3">Loading orders...</p>
                                </div>
                            ) : data.length === 0 ? (
                                <div className="text-center py-5">
                                    <img 
                                        src={assets.Parcel} 
                                        alt="No orders" 
                                        height={120} 
                                        width={120}
                                        className="mb-3"
                                    />
                                    <h5>No orders found</h5>
                                    <p className="text-muted">You haven't placed any orders yet.</p>
                                </div>
                            ) : (
                                <div className="table-responsive">
                                    <table className="table table-hover">
                                        <thead>
                                            <tr>
                                                <th>Order ID</th>
                                                <th>Items</th>
                                                <th>Amount</th>
                                                <th>Status</th>
                                                <th>Date</th>
                                                <th>Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {data.map((order, index) => (
                                                <tr key={order.id || index}>
                                                    <td className="align-middle">
                                                        <div className="d-flex align-items-center gap-2">
                                                            <img 
                                                                src={assets.Parcel} 
                                                                alt="Order" 
                                                                height={48} 
                                                                width={48}
                                                                className="rounded-circle"
                                                            />
                                                            <span className="fw-semibold">#{order.id?.slice(-8) || `ORD${index + 1}`}</span>
                                                        </div>
                                                    </td>
                                                    <td className="align-middle">
                                                        <small className="text-muted">
                                                            {formatItems(order.orderedItems)}
                                                        </small>
                                                    </td>
                                                    <td className="align-middle fw-bold">
                                                        ₹{order.amount?.toFixed(2) || "0.00"}
                                                    </td>
                                                    <td className="align-middle">
                                                        <span className={`fw-bold text-capitalize ${getStatusColor(order.orderStatus)}`}>
                                                            ● {order.orderStatus || "Pending"}
                                                        </span>
                                                    </td>
                                                    <td className="align-middle">
                                                        <small className="text-muted">
                                                            {new Date(order.createdAt || Date.now()).toLocaleDateString()}
                                                        </small>
                                                    </td>
                                                    <td className="align-middle">
                                                        <button 
                                                            className='btn btn-sm btn-outline-primary'
                                                            onClick={fetchOrders}
                                                            title="Refresh"
                                                        >
                                                            <i className='bi bi-arrow-clockwise'></i>
                                                        </button>
                                                        <button 
                                                            className='btn btn-sm btn-outline-info ms-2'
                                                            onClick={() => {
                                                                // View order details
                                                                toast.info(`Viewing order #${order.id}`);
                                                            }}
                                                            title="View Details"
                                                        >
                                                            <i className='bi bi-eye'></i>
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>
                        
                        <div className="card-footer text-muted text-center">
                            <small>Showing {data.length} orders</small>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MyOrders;