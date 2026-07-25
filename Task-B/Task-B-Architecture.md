# Task B – Design Page Pulse for Scale

## Overview

Page Pulse is a production-grade URL auditing service that accepts website URLs from clients, performs automated audits, and returns useful metadata such as response time, page title, HTTP status, and other health information.

The current implementation works well for normal traffic. However, the next requirement is to support:

- 10,000 URL audits per day
- Burst traffic of up to 500 concurrent requests
- Customer-facing response time SLA
- High availability
- Easy horizontal scaling
- Fault tolerance
- Operational monitoring

The architecture below is designed to satisfy these requirements while remaining cost-effective and maintainable.

---

## High-Level Architecture

The architecture diagram below illustrates the overall design of the Page Pulse system.

![Page Pulse Architecture](diagrams/architecture-diagram.png)

---

# System Components

## 1. Load Balancer

The Load Balancer distributes incoming traffic across multiple API servers.

Responsibilities:

- Prevent server overload
- Health checks
- High availability
- Horizontal scaling

Recommended:

- Nginx
- HAProxy
- Cloud Load Balancer

---

## 2. API Servers

The Express application handles:

- URL validation
- Authentication (future)
- Rate limiting
- Cache lookup
- Queue submission
- Response generation

The API server performs minimal work before passing audit jobs to workers.

This keeps response latency low.

---

## 3. Redis Cache

Redis stores recently completed audit results.

Benefits:

- Prevent duplicate website fetches
- Faster repeated requests
- Lower bandwidth usage
- Reduced worker load

The cache expiration time is configurable.

---

## 4. RabbitMQ Queue

Instead of immediately auditing every request, audit jobs are pushed into RabbitMQ.

Benefits:

- Smooth handling of burst traffic
- Prevent API overload
- Retry failed jobs
- Buffer traffic spikes

Workers consume jobs independently.

---

## 5. Worker Services

Workers perform the expensive operations:

- Website download
- HTML parsing
- Metadata extraction
- Response timing
- Result storage

Workers can scale independently from the API.

---

## 6. PostgreSQL

Stores:

- Audit history
- Response times
- Error logs
- Audit metadata
- Analytics data

Although Redis stores temporary cache data, PostgreSQL stores permanent records.

---

## 7. Monitoring Stack

Production monitoring includes:

- Prometheus
- Grafana
- Winston Logs

These provide:

- Metrics
- Dashboards
- Alerts
- Error tracking
- Capacity planning

---

# Request Flow

1. Client sends POST /api/audit
2. Load Balancer selects an API instance
3. API validates the request
4. Redis cache is checked
5. If cache hit → return immediately
6. Otherwise enqueue the job
7. Worker consumes the job
8. Worker fetches website
9. Worker extracts audit data
10. Store results
11. Cache response
12. Return result to client

---

# State Management

Temporary State

- Redis Cache
- Queue Messages

Persistent State

- PostgreSQL Database

Application State

- Stateless API Servers

Because API servers remain stateless, additional instances can be added without migrating user sessions.

---

# Scalability Strategy

The architecture supports horizontal scaling by independently increasing:

- API instances
- Worker processes
- Redis capacity
- Database replicas

This allows the system to continue serving requests during traffic spikes while maintaining low response latency.

---

# SLA Objective

Target Availability:

99.9%

Target API Response:

<500ms for cached requests

<5 seconds for fresh audits

Target Error Rate:

<1%