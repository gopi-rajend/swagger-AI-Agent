# Swagger AI Agent

Swagger AI Agent is an API-first platform for working with Swagger and OpenAPI specifications. The goal of this project is to help users ingest API definitions, validate them, plan executions, and eventually generate reusable test artifacts and automation flows.

This repository currently provides a Node.js + TypeScript foundation for the core service, along with a Java/Spring Boot companion module for future expansion.

## Overview

The project is designed to support the following capabilities:

- Parse and validate Swagger/OpenAPI documents
- Structure API execution workflows around documented endpoints
- Provide a modular foundation for future test generation and reporting
- Support both Node.js-based and Java-based implementation paths

## Project Structure

- [src](src) - Core application source, routes, middleware, and server bootstrap
- [tests](tests) - API and integration tests
- [docs](docs) - Architecture notes and implementation documents
- [prompts](prompts) - Prompt and design reference materials
- [scripts](scripts) - Utility and automation scripts
- [config](config) - Environment/configuration-related files
- [swagger-ai-agent-java](swagger-ai-agent-java) - Java/Spring Boot companion module

## Tech Stack

- Node.js
- TypeScript
- Express
- dotenv
- ts-node and nodemon
- ESLint
- Java/Spring Boot (optional companion module)

## Prerequisites

Before running the project, make sure you have the following installed:

- Node.js 18+ (or a compatible version)
- npm
- Java 17+ (for the Java module)

## Getting Started

### Node.js service

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build the project:

```bash
npm run build
```

Run the compiled application:

```bash
npm start
```

### Java module

To work with the Java companion module:

```bash
cd swagger-ai-agent-java
mvn clean verify
mvn spring-boot:run
```

## Available Scripts

The main scripts available in the Node.js project are:

- `npm run dev` - Start the app in development mode
- `npm run build` - Compile the TypeScript project
- `npm start` - Run the built application
- `npm run lint` - Run lint checks
- `npm test` - Run the current test command

## Configuration

Environment-specific configuration can be added through the existing config files and environment variables. Avoid committing secrets or sensitive credentials to the repository.

## Roadmap

Planned development areas include:

- Phase 1: Project skeleton and core API setup
- Phase 2: Domain models and repository structure
- Phase 3: Swagger/OpenAPI ingestion and normalization
- Phase 4: Validation and environment configuration
- Phase 5: Execution planning and request orchestration
- Phase 6: Test generation and reporting
- Phase 7: UI and advanced workflow support

## License

This project does not currently declare a license in the repository. Please confirm the intended license before public distribution or reuse.

## Contributing

Contributions and suggestions are welcome. Please keep changes focused, documented, and free of sensitive data.
