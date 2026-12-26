---
title: A checklist for moving Spring Boot and Kafka apps between clouds
date: 2026-12-06
summary: Practical notes from migrating services that depend on Kafka without losing messages.
category: Cloud
tags: Kafka, Migration, Spring Boot
---

Moving an application is the easy part. Moving the messages it depends on is where teams get hurt.

## Before the move

- List every config value and secret the service reads, and where each one lives.
- Recreate topics with the same partition counts and retention on the new side.
- Decide how consumer group offsets will carry over, or accept a replay and make consumers idempotent.

## During the move

- Run old and new side by side first, and compare outputs.
- Switch producers before consumers, or the other way round, but never without a plan for in-flight messages.
- Keep a rollback you have actually tested.

## After the move

Run a load test on the new environment. JMeter is enough to show whether latency and resource use match what you had before.
