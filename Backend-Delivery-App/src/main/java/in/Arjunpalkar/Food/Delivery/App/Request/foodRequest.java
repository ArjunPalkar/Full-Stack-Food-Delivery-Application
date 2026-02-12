package in.Arjunpalkar.Food.Delivery.App.Request;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class foodRequest {

    private String name;
    private String description;
    private double price;
    private String category;
}
