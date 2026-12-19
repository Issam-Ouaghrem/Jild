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
                .build();
    }
}
