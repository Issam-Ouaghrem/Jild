package tn.esprit.tannery;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI tanneryOpenAPI() {
        return new OpenAPI()
                .info(new Info()
                        .title("Tannery API")
                        .description("Documentation of the Tannery microservice")
                        .version("1.0.0"));
    }
}
