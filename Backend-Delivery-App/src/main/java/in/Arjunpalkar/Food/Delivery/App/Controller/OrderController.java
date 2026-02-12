package in.Arjunpalkar.Food.Delivery.App.Controller;

import com.razorpay.RazorpayException;
import in.Arjunpalkar.Food.Delivery.App.Request.OrderRequest;
import in.Arjunpalkar.Food.Delivery.App.Request.OrderResponse;
import in.Arjunpalkar.Food.Delivery.App.Service.OrderService;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.parameters.P;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/orders")
@AllArgsConstructor
public class OrderController {

    private final OrderService orderService;

    @PostMapping("/create")
    @ResponseStatus(HttpStatus.CREATED)
    public OrderResponse createOrderWithPayment(@RequestBody OrderRequest request) throws RazorpayException {
       OrderResponse response =  orderService.createOrderwithPayment(request);
       return response;

    }

       @GetMapping("/verify")
    private void verifyPayment(@RequestBody Map<String ,String> paymentData){
        orderService.verifyPayment(paymentData,"Paid");
    }

    @GetMapping
    public List<OrderResponse> getOrders(){
        return orderService.getUserOrders();

    }

    @DeleteMapping("/{orderId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteOrder(@PathVariable String orderId){
        orderService.removeOrder(orderId);
    }

    // for admin panel
  @GetMapping("/all")
    public List<OrderResponse> getOrdersOfAllUsers(){
        return orderService.getOrdersofAllUsers();

    }
 // for admin panel
   @PatchMapping("/status/{orderId}")
    public void updateOrderstatus(@PathVariable  String orderId,@RequestParam String status){
        orderService.updateOrderStatus(orderId,status);

    }
}
