package in.Arjunpalkar.Food.Delivery.App;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.mongodb.repository.config.EnableMongoRepositories;

@SpringBootApplication
@EnableMongoRepositories
public class FoodDeliveryAppApplication {
	public static void main(String[] args) {
		SpringApplication.run(FoodDeliveryAppApplication.class, args);
	}
}