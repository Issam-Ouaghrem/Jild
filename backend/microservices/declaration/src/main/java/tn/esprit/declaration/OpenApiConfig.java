package tn.esprit.declaration;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI declarationOpenAPI() {
        return new OpenAPI()
                .info(new Info()
                        .title("Declaration API")
                        .description("Documentation of the Declaration microservice")
                        .version("1.0.0"));
    }
}
