package in.Arjunpalkar.Food.Delivery.App.Service;

import in.Arjunpalkar.Food.Delivery.App.Entity.foodentity;
import in.Arjunpalkar.Food.Delivery.App.Repository.foodRepository;
import in.Arjunpalkar.Food.Delivery.App.Request.foodRequest;
import in.Arjunpalkar.Food.Delivery.App.Request.foodResponse;
import lombok.AllArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;
import software.amazon.awssdk.core.sync.RequestBody;
import software.amazon.awssdk.services.s3.S3Client;
import software.amazon.awssdk.services.s3.model.DeleteObjectRequest;
import software.amazon.awssdk.services.s3.model.PutObjectRequest;
import software.amazon.awssdk.services.s3.model.PutObjectResponse;

import java.io.IOException;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class foodServiceImpl implements foodservice {

    @Autowired
    private S3Client s3Client;

    @Autowired
    private foodRepository foodRepository;

    @Value("${aws.s3.bucketname}")
    private String BucketName;

    @Override
    public String uploadFile(MultipartFile file) {

        String filenameExtension = file.getOriginalFilename()
                .substring(file.getOriginalFilename().lastIndexOf(".") + 1);

        String key = UUID.randomUUID().toString() + "." + filenameExtension;

        try {
            PutObjectRequest putObjectRequest = PutObjectRequest.builder()
                    .bucket(BucketName)
                    .key(key)
                    .acl("public-read")
                    .contentType(file.getContentType())
                    .build();

            PutObjectResponse response =
                    s3Client.putObject(putObjectRequest, RequestBody.fromBytes(file.getBytes()));

            if (response.sdkHttpResponse().isSuccessful()) {
                return "https://" + BucketName + ".s3.amazonaws.com/" + key;
            } else {
                throw new ResponseStatusException(
                        HttpStatus.INTERNAL_SERVER_ERROR, "File upload failed");
            }

        } catch (IOException ex) {
            throw new ResponseStatusException(
                    HttpStatus.INTERNAL_SERVER_ERROR,
                    "An error occurred while uploading the file");
        }
    }

    @Override
    public foodResponse addfood(foodRequest request, MultipartFile file) {
        foodentity newfoodentity = convertToentity(request);
        String imageUrl = uploadFile(file);
        newfoodentity.setImageUrl(imageUrl);
        newfoodentity = foodRepository.save(newfoodentity);
        return convertToResponse(newfoodentity);
    }

    @Override
    public List<foodResponse> readfoods() {
       List<foodentity> databaseEntries = foodRepository.findAll();
      return databaseEntries.stream().map(object -> convertToResponse(object)).collect(Collectors.toList());
    }

    @Override
    public foodResponse readfood(String id) {
       foodentity existingfood = foodRepository.findById(id).orElseThrow(()-> new RuntimeException("food not found for this id : "+id));
       return convertToResponse(existingfood);
    }

    @Override
    public boolean deletefile(String filename) {
        DeleteObjectRequest deleteObjectRequest = DeleteObjectRequest.builder()
                .bucket(BucketName)
                .key(filename)
                .build();
        s3Client.deleteObject(deleteObjectRequest);
        return true;
    }

    @Override
    public void deletefood(String id) {
        foodResponse response = readfood(id);
        String imageUrl = response.getImageUrl();
        String filename = imageUrl.substring(imageUrl.lastIndexOf("/")+1);
      boolean isfileDeleted =deletefile(filename);
      if (isfileDeleted){
          foodRepository.deleteById(response.getId());
      }
    }

    private foodentity convertToentity(foodRequest request) {
        return foodentity.builder()
                .name(request.getName())
                .description(request.getDescription())
                .category(request.getCategory())
                .price(request.getPrice())
                .build();
    }

    private foodResponse convertToResponse(foodentity entity) {
        return foodResponse.builder()
                .id(entity.getId())
                .name(entity.getName())
                .category(entity.getCategory())
                .description(entity.getDescription())
                .price(entity.getPrice())
                .imageUrl(entity.getImageUrl())
                .build();
    }
}
