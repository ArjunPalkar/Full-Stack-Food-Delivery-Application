package in.Arjunpalkar.Food.Delivery.App.Service;

import in.Arjunpalkar.Food.Delivery.App.Request.CartRequest;
import in.Arjunpalkar.Food.Delivery.App.Request.CartResponse;

public interface CartService {

    CartResponse addToCart(CartRequest request);

    CartResponse getCart();

    void clearCart();

    CartResponse removeFromCart(CartRequest cartRequest);

}
