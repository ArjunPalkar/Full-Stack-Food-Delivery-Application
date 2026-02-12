import React, { useEffect, useState } from "react";
import axios from "axios";
import { assets } from "../../assets/assets";
import { toast } from "react-toastify";

const Orders = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  //  Fetch Orders
  const fetchOrders = async () => {
    try {
      const response = await axios.get(
        "http://localhost:8081/api/orders/all"
      );
      setData(response.data || []);
    } catch (error) {
      toast.error("Failed to load orders");
    } finally {
      setLoading(false);
    }
  };

  //Update Status
  const updateStatus = async (event, orderId) => {
    try {
      const status = event.target.value;

      const response = await axios.patch(
        `http://localhost:8081/api/orders/status/${orderId}?status=${status}`
      );

      if (response.status === 200) {
        toast.success("Order status updated");
        fetchOrders();
      }
    } catch (error) {
      toast.error("Failed to update status");
    }
  };

  // Helpers
  const formatItems = (items = []) =>
    items.map((i) => `${i.name} x${i.quantity}`).join(", ");

  const getItemsCount = (items = []) =>
    items.reduce((total, item) => total + (item.quantity || 0), 0);

  const getStatusColor = (status) => {
    switch (status) {
      case "Delivered":
        return "text-success";
      case "Out for Delivery":
        return "text-warning";
      case "Food Preparing":
        return "text-info";
      default:
        return "text-secondary";
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div className="container py-5">
      <div className="card shadow">
        <div className="card-header bg-primary text-white">
          <h4 className="mb-0">My Orders</h4>
        </div>

        <div className="card-body">
          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" />
              <p className="mt-3">Loading orders...</p>
            </div>
          ) : data.length === 0 ? (
            <div className="text-center py-5">
              <img src={assets.Parcel} height={120} alt="No Orders" />
              <h5>No orders found</h5>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>User ID</th>
                    <th>Items</th>
                    <th>Items Count</th>
                    <th>Amount</th>
                    <th>Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {data.map((order, index) => (
                    <tr key={order.id || index}>
                      <td>
                        <strong>#{order.id?.slice(-6)}</strong>
                        <div className="text-muted small">
                          {order.userAddress}
                        </div>
                      </td>

                      <td>
                        <small className="text-muted">
                          {order.userId || "N/A"}
                        </small>
                      </td>

                      <td>
                        <small>{formatItems(order.orderedItems)}</small>
                      </td>

                      <td className="fw-bold">
                        {getItemsCount(order.orderedItems)}
                      </td>

                      <td className="fw-bold">
                        ₹{order.amount?.toFixed(2) || "0.00"}
                      </td>


                      <td>
                        {new Date(
                          order.createdAt || Date.now()
                        ).toLocaleDateString()}
                      </td>

                      <td>
                        <select
                          className="form-control"
                          value={order.orderStatus}
                          onChange={(e) =>
                            updateStatus(e, order.id)
                          }
                        >
                          <option value="Food Preparing">
                            Food Preparing
                          </option>
                          <option value="Out for Delivery">
                            Out for Delivery
                          </option>
                          <option value="Delivered">Delivered</option>
                        </select>

                        <button
                          className="btn btn-sm btn-outline-info ms-2"
                          onClick={() =>
                            toast.info(`Viewing order #${order.id}`)
                          }
                        >
                          
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="card-footer text-center text-muted">
          Showing {data.length} orders
        </div>
      </div>
    </div>
  );
};

export default Orders;
