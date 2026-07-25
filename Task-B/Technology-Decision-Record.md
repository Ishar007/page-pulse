# Technology Decision Record (TDR)

## Objective

The goal of Page Pulse is to provide a scalable, reliable, and production-ready URL auditing service capable of handling 10,000 audits per day while maintaining a low response time and high availability.

---

# Technology Choices

## 1. Node.js + Express

### Selected

- Node.js
- Express.js

### Why?

- Excellent performance for I/O-bound applications.
- Lightweight and fast.
- Large ecosystem.
- Easy horizontal scaling.

### Alternative Considered

Spring Boot (Java)

### Why Rejected?

Although Spring Boot offers excellent scalability, it requires more memory and has a steeper learning curve. Express is simpler and sufficient for the current workload.

---

## 2. Redis

### Selected

Redis Cache

### Why?

- Extremely fast in-memory cache.
- Reduces repeated website fetches.
- Shared across multiple API instances.
- Configurable cache expiration.

### Alternative Considered

Application Memory Cache

### Why Rejected?

An in-memory cache only works within a single server instance and cannot be shared across multiple servers.

---

## 3. RabbitMQ

### Selected

RabbitMQ Message Queue

### Why?

- Handles traffic bursts efficiently.
- Prevents API overload.
- Supports retries.
- Decouples API servers from workers.

### Alternative Considered

Cron Jobs

### Why Rejected?

Cron jobs cannot process real-time workloads or manage concurrent requests efficiently.

---

## 4. PostgreSQL

### Selected

PostgreSQL

### Why?

- Reliable relational database.
- ACID compliance.
- Strong consistency.
- Excellent indexing.

### Alternative Considered

MongoDB

### Why Rejected?

MongoDB provides flexible schemas but is less suitable for structured audit history and analytical queries.

---

## 5. Winston

### Selected

Winston Logger

### Why?

- Structured JSON logs.
- Multiple transports.
- Easy integration.
- Production-ready logging.

### Alternative Considered

console.log()

### Why Rejected?

console.log() lacks structured logging, filtering, and centralized log management.

---

# Summary

| Component | Selected | Alternative | Reason |
|-----------|----------|-------------|--------|
| Backend | Express | Spring Boot | Lightweight and fast |
| Cache | Redis | In-memory cache | Shared cache across servers |
| Queue | RabbitMQ | Cron Jobs | Handles bursts efficiently |
| Database | PostgreSQL | MongoDB | Strong consistency |
| Logging | Winston | console.log() | Structured production logs |