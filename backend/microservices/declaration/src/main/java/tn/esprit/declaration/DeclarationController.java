package tn.esprit.declaration;


import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/declaration")
@Tag(name = "Declaration", description = "Declaration microservice API")
public class DeclarationController {

    @Operation(summary = "Hello endpoint of the Declaration microservice")
    @GetMapping("/hello")
    public String sayHello() {

        return "Hello Im microservice Declaration !";
    }
}
