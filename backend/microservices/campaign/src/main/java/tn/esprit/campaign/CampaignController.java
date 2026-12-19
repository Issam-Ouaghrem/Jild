package tn.esprit.campaign;


import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/campaign")
@Tag(name = "Campaign", description = "Campaign microservice API")
public class CampaignController {

    @Operation(summary = "Hello endpoint of the Campaign microservice")
    @GetMapping("/hello")
    public String sayHello() {

        return "Hello Im microservice Campaign !";
    }
}
