package tn.esprit.declaration;


import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/declaration")
public class DeclarationController {

    @GetMapping("/hello")
    public String sayHello() {

        return "Hello Im microservice Declaration !";
    }
}
