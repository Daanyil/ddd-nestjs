<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

# DDD NestJS API

A professional, production-ready server-side application built with **NestJS**, following **Domain-Driven Design (DDD)** principles.

## 🚀 Overview

This project serves as a robust foundation for building scalable and maintainable microservices or monolithic backends. It leverages a modular architecture and clean code practices to ensure long-term project health.

## 🛠 Technology Stack

- **Framework**: [NestJS](https://nestjs.com/) (v11+)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Validation**: [Class-validator](https://github.com/typestack/class-validator) & [Joi](https://joi.dev/) (for env)
- **Logging**: [nestjs-pino](https://github.com/iamolegga/nestjs-pino)
- **Documentation**: [Swagger (OpenAPI)](https://docs.nestjs.com/openapi/introduction)
- **Testing**: [Jest](https://jestjs.io/) & Supertest
- **Linting & Formatting**: ESLint & Prettier
- **Git Hooks**: Husky & Lint-staged

## 🏗 Architecture (DDD)

The project is organized into features/modules, each following a layered Domain-Driven Design approach:

- **`Domain`**: Contains enterprise business rules, entities, and repository interfaces. It is the core of the application and has zero dependencies on external layers.
- **`Application`**: Implements application-specific business rules (Use Cases). It acts as a mediator between the interface layer and the domain.
- **`Infrastructure`**: Handles technical concerns such as database persistence (Repositories), external API calls, and configuration.
- **`Interface`**: Defines the entry points to the system, such as REST Controllers or CLI commands.

### Directory Structure

```text
src/
├── common/          # Shared filters, interceptors, and decorators
├── config/          # Application and database configurations
├── modules/         # Feature-based modules (e.g., Product, User)
│   └── [feature]/
│       ├── application/   # Use cases, DTOs, Mappers
│       ├── domain/        # Entities, Interfaces
│       ├── infrastructure/# Persistence implementations
│       └── interface/     # Controllers
└── main.ts          # Application entry point
```

## 🚦 Getting Started

### Prerequisites

- Node.js (v20+)
- npm (v10+)

### Setup

```bash
# Install dependencies
$ npm install

# Copy environment variables
$ cp .env.example .env
```

### Running the App

```bash
# Development mode
$ npm run start:dev

# Production mode
$ npm run start:prod
```

## 📜 API Documentation

Once the application is running, you can access the interactive Swagger UI at:
`http://localhost:3000/api` (Default port)

## 🧪 Testing

The project maintains a high standard for quality with a global coverage threshold of **80%**.

```bash
# Run unit tests
$ npm run test

# Run E2E tests
$ npm run test:e2e

# Generate test coverage
$ npm run test:cov
```

## 🧼 Quality Control

- **ESLint**: Configured with strict TypeScript rules.
- **Prettier**: Ensures consistent code style.
- **Husky**: Automatically runs linting and formatting on every commit.

---
Created by Danyil

