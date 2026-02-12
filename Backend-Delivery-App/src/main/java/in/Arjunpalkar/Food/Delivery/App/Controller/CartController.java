package in.Arjunpalkar.Food.Delivery.App.Controller;

import in.Arjunpalkar.Food.Delivery.App.Request.CartRequest;
import in.Arjunpalkar.Food.Delivery.App.Request.CartResponse;
import in.Arjunpalkar.Food.Delivery.App.Service.CartService;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.Map;

@RestController
@AllArgsConstructor
@RequestMapping("/api/cart")
public class CartController {

    private final CartService cartService;


    @PostMapping
    public CartResponse addTocart(@RequestBody CartRequest request){
       String foodId = request.getFoodId();

       if (foodId == null || foodId.isEmpty()){
          throw  new ResponseStatusException(HttpStatus.BAD_REQUEST,"FoodId not Found");
       }
     return   cartService.addToCart(request);
    }


@GetMapping
    public CartResponse getCart(){
           return cartService.getCart();
    }


    @DeleteMapping
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void clearCart(){
        cartService.clearCart();

    }
    @PostMapping("/remove")
    public  CartResponse removeFromeCart(@RequestBody CartRequest request){
        String foodId = request.getFoodId();
        if (foodId == null || foodId.isEmpty()){
            throw  new ResponseStatusException(HttpStatus.BAD_REQUEST,"FoodId not Found");
        }
       return  cartService.removeFromCart(request);
    }
}
