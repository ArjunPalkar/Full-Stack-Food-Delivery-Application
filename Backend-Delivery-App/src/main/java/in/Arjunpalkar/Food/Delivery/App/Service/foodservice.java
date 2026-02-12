package in.Arjunpalkar.Food.Delivery.App.Service;

import in.Arjunpalkar.Food.Delivery.App.Request.foodRequest;
import in.Arjunpalkar.Food.Delivery.App.Request.foodResponse;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

public interface foodservice {

    String uploadFile(MultipartFile file);

    foodResponse addfood(foodRequest request, MultipartFile file);

    List<foodResponse>readfoods();

    foodResponse readfood(String id);


    boolean deletefile(String filename);

    void deletefood(String id);

}
