package tn.esprit.campaign;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI campaignOpenAPI() {
        return new OpenAPI()
                .info(new Info()
                        .title("Campaign API")
                        .description("Documentation of the Campaign microservice")
                        .version("1.0.0"));
    }
}
