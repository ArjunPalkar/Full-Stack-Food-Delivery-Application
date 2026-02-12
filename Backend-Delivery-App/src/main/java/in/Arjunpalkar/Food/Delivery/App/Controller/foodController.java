package in.Arjunpalkar.Food.Delivery.App.Controller;


import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import in.Arjunpalkar.Food.Delivery.App.Request.foodRequest;
import in.Arjunpalkar.Food.Delivery.App.Request.foodResponse;
import in.Arjunpalkar.Food.Delivery.App.Service.foodservice;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@AllArgsConstructor
@RequestMapping("/api/foods")
@CrossOrigin("*")
public class foodController {

    private final foodservice  foodservice;

    @PostMapping
    public foodResponse addfood(@RequestPart("food")String foodString, @RequestPart("file")MultipartFile file){
        ObjectMapper objectMapper =new ObjectMapper();
        foodRequest request = null;
        try {
           request =  objectMapper.readValue(foodString,foodRequest.class);

        }catch (JsonProcessingException ex){
            throw  new ResponseStatusException(HttpStatus.BAD_REQUEST,"Invalid JSON Format");
        }
        foodResponse response = foodservice.addfood(request,file);
        return response;
    }
    @GetMapping
    public List<foodResponse> readfoods(){
        return foodservice.readfoods();
    }

    @GetMapping("/{id}")
    public foodResponse readfood(@PathVariable String id){
        return foodservice.readfood(id);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deletefood(@PathVariable String id){
        foodservice.deletefood(id);

    }
}
