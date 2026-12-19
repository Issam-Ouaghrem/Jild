package tn.esprit.collection;


import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/collection")
@Tag(name = "Collection", description = "Collection microservice API")
public class CollectionController {

    @Operation(summary = "Hello endpoint of the Collection microservice")
    @GetMapping("/hello")
    public String sayHello() {

        return "Hello Im microservice Collection !";
    }
}
