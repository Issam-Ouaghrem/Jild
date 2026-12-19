package tn.esprit.tannery;


import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/tannery")
@Tag(name = "Tannery", description = "Tannery microservice API")
public class TanneryController {

    @Operation(summary = "Hello endpoint of the Tannery microservice")
    @GetMapping("/hello")
    public String sayHello() {

        return "Hello Im microservice Tannery !";
    }
}
