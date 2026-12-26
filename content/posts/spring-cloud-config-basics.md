---
title: Keep configuration out of your code with Spring Cloud Config
date: 2026-12-06
summary: One config server, many services: how I externalise settings in Spring Boot microservices.
category: Architecture
tags: Spring Cloud, Microservices, Configuration
---

When you run more than a couple of services, settings drift. A database URL changes in one place and not another, and a release breaks.

## The idea

Spring Cloud Config runs one small service that serves configuration to the others. Each service asks it for the settings that match its name and profile.

## Pointing a service at it

```yaml
spring:
  application:
    name: user-service
  config:
    import: "optional:configserver:http://localhost:8888"
```

The config server reads files such as user-service-prod.yml from a Git repository, so every change is reviewed and versioned like code.

## What I check before shipping

- Secrets never live in the config repo.
- Every service has a safe default if the config server is down.
- Profiles (dev, test, prod) are the only difference between environments.
