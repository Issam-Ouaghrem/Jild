package tn.esprit.cs.devgenius.gatway;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;
import org.springframework.cloud.gateway.route.RouteLocator;
import org.springframework.cloud.gateway.route.builder.RouteLocatorBuilder;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
@EnableDiscoveryClient
public class GatwayApplication {

    public static void main(String[] args) {
        SpringApplication.run(GatwayApplication.class, args);
    }

    @Bean //
    public RouteLocator gatewayRoutes(RouteLocatorBuilder builder){
        //EUREKA + Gateway
        //roundRobin: LoadBalancer
        return builder.routes()
                .route("declaration",r->r.path("/api/declaration/**")
                        .uri("lb://DECLARATION") )
                .route("campaign",r->r.path("/api/campaign/**")
                        .uri("lb://CAMPAIGN") )
                .route("collection",r->r.path("/api/collection/**")
                        .uri("lb://COLLECTION") )
                .route("marketplace",r->r.path("/api/marketplace/**")
                        .uri("lb://MARKETPLACE") )
                .route("tannery",r->r.path("/api/tannery/**")
                        .uri("lb://TANNERY") )

                //Swagger: /api-docs/{service} -> {service}/v3/api-docs
                //(read by the central Swagger UI at /swagger-ui.html)
                .route("declaration-docs",r->r.path("/api-docs/declaration")
                        .filters(f->f.setPath("/v3/api-docs"))
                        .uri("lb://DECLARATION") )
                .route("campaign-docs",r->r.path("/api-docs/campaign")
                        .filters(f->f.setPath("/v3/api-docs"))
                        .uri("lb://CAMPAIGN") )
                .route("collection-docs",r->r.path("/api-docs/collection")
                        .filters(f->f.setPath("/v3/api-docs"))
                        .uri("lb://COLLECTION") )
                .route("marketplace-docs",r->r.path("/api-docs/marketplace")
                        .filters(f->f.setPath("/v3/api-docs"))
                        .uri("lb://MARKETPLACE") )
                .route("tannery-docs",r->r.path("/api-docs/tannery")
                        .filters(f->f.setPath("/v3/api-docs"))
                        .uri("lb://TANNERY") )
                .build();
    }
}
