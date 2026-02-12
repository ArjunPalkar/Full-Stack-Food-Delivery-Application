package in.Arjunpalkar.Food.Delivery.App.Service;

import com.razorpay.RazorpayException;
import in.Arjunpalkar.Food.Delivery.App.Request.OrderRequest;
import in.Arjunpalkar.Food.Delivery.App.Request.OrderResponse;

import java.util.List;
import java.util.Map;

public interface OrderService {

   OrderResponse createOrderwithPayment(OrderRequest request) throws RazorpayException;

   void verifyPayment(Map<String,String>paymentData,String status);

   List<OrderResponse> getUserOrders();

   void removeOrder(String orderId);

   List<OrderResponse> getOrdersofAllUsers();

   void updateOrderStatus(String orderId,String status);
}
