package in.Arjunpalkar.Food.Delivery.App.Repository;

import in.Arjunpalkar.Food.Delivery.App.Entity.foodentity;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface foodRepository extends MongoRepository<foodentity, String> {
}
