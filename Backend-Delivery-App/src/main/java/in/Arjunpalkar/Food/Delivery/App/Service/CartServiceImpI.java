package in.Arjunpalkar.Food.Delivery.App.Service;

import in.Arjunpalkar.Food.Delivery.App.Entity.CartEntity;
import in.Arjunpalkar.Food.Delivery.App.Repository.CartRepository;
import in.Arjunpalkar.Food.Delivery.App.Request.CartRequest;
import in.Arjunpalkar.Food.Delivery.App.Request.CartResponse;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@Service
@AllArgsConstructor
public class CartServiceImpI implements   CartService{
    private final CartRepository cartRepository;
    private final UserService userService;
    @Override
    public CartResponse addToCart(CartRequest request) {
       String loggedInUserId = userService.findByUserId();
       Optional<CartEntity> cartOptional = cartRepository.findByUserId(loggedInUserId);
     CartEntity cart =  cartOptional.orElseGet(() -> new CartEntity(loggedInUserId,new HashMap<>()));
     Map<String,Integer> CartItems = cart.getItems();
     CartItems.put(request.getFoodId(),CartItems.getOrDefault(request.getFoodId(),0)+1);
     cart.setItems(CartItems);
     cart =  cartRepository.save(cart);
     return ConvertToResponse(cart);
    }

    @Override
    public CartResponse getCart() {
        String loggedInUserId = userService.findByUserId();
        CartEntity entity = cartRepository.findByUserId(loggedInUserId)
                .orElse(new CartEntity(null,loggedInUserId,new HashMap<>()));
        return ConvertToResponse(entity);
    }

    @Override
    public void clearCart() {
        String loggedInUserId = userService.findByUserId();
        cartRepository.deleteByUserId(loggedInUserId);
    }

    @Override
    public CartResponse removeFromCart(CartRequest cartRequest) {
        String loggedInUserId = userService.findByUserId();
      CartEntity entity =  cartRepository.findByUserId(loggedInUserId)
                .orElseThrow(() -> new RuntimeException("Cart is Not Found"));
      Map<String,Integer> cartItems = entity.getItems();
      if (cartItems.containsKey(cartRequest.getFoodId())){
          int CurrentQty = cartItems.get(cartRequest.getFoodId());

          if (CurrentQty > 0 ){
              cartItems.put(cartRequest.getFoodId(),CurrentQty - 1);
          }else {
              cartItems.remove(cartRequest.getFoodId());
          }
         entity = cartRepository.save(entity);
      }
     return    ConvertToResponse(entity);

    }

    private CartResponse ConvertToResponse( CartEntity cartentity){
        return CartResponse.builder()
                .id(cartentity.getId())
                .items(cartentity.getItems())
                .build();

    }
}
