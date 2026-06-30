# Swagger AI Agent (Java)

Phase 1 scaffold for the Java + Spring Boot + RestAssured implementation. This module mirrors the architecture specification and will grow phase-by-phase.

## How to run

```powershell
mvn clean verify
mvn spring-boot:run
```

Profiles load external config from `config/application-<profile>.yml` (defaults to `dev`). Actuator health is available at `/actuator/health`.
