package in.Arjunpalkar.Food.Delivery.App.Service;

import in.Arjunpalkar.Food.Delivery.App.Request.UserRequest;
import in.Arjunpalkar.Food.Delivery.App.Request.UserResponse;

public interface UserService {
    UserResponse registerUser(UserRequest request);
    String findByUserId();
}