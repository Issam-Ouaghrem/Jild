package tn.esprit.marketplace;


import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/marketplace")
@Tag(name = "Marketplace", description = "Marketplace microservice API")
public class MarketplaceController {

    @Operation(summary = "Hello endpoint of the Marketplace microservice")
    @GetMapping("/hello")
    public String sayHello() {

        return "Hello Im microservice Marketplace !";
    }
}
