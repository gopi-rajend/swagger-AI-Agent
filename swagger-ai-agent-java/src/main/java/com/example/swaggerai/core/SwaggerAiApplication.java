package com.example.swaggerai.core;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.properties.ConfigurationPropertiesScan;

@SpringBootApplication(scanBasePackages = "com.example.swaggerai")
@ConfigurationPropertiesScan("com.example.swaggerai")
public class SwaggerAiApplication {

    public static void main(String[] args) {
        SpringApplication.run(SwaggerAiApplication.class, args);
    }
}
