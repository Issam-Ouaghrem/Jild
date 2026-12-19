package tn.esprit.collection;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI collectionOpenAPI() {
        return new OpenAPI()
                .info(new Info()
                        .title("Collection API")
                        .description("Documentation of the Collection microservice")
                        .version("1.0.0"));
    }
}
