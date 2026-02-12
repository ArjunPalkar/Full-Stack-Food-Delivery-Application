package in.Arjunpalkar.Food.Delivery.App.Service;

import org.springframework.security.core.Authentication;

public interface AuthenticationFacade {
    Authentication getAuthentication();
}