# 🚀 Page Pulse – Production-grade URL Audit Service

![CI](https://github.com/Ishar007/page-pulse/actions/workflows/ci.yml/badge.svg)

A production-ready backend REST API built with **Node.js** and **Express.js** that audits websites by validating URLs, fetching metadata, measuring response time, caching results, and exposing a scalable API.

---

# 🌐 Live API

**Render Deployment**

https://page-pulse-r2vl.onrender.com

---

## ✨ Features

- ✅ URL Validation using Zod
- ✅ Website Health Audit
- ✅ HTML Title Extraction
- ✅ HTTP Status Detection
- ✅ Response Time Measurement
- ✅ Configurable Request Timeout
- ✅ In-Memory Caching
- ✅ Rate Limiting
- ✅ Concurrency Control
- ✅ Structured Logging (Winston)
- ✅ Unique Request IDs
- ✅ Unit Testing (Jest + Supertest)
- ✅ GitHub Actions Continuous Integration
- ✅ Render Cloud Deployment

---

## 🛠️ Tech Stack

| Category | Technologies |
|----------|--------------|
| Backend | Node.js, Express.js |
| HTTP Client | Axios |
| HTML Parser | Cheerio |
| Validation | Zod |
| Cache | Node Cache |
| Logging | Winston |
| Rate Limiting | Express Rate Limit |
| Concurrency | p-limit |
| Testing | Jest, Supertest |
| CI/CD | GitHub Actions |
| Deployment | Render |

---

## 📂 Project Structure

```text
page-pulse/
│
├── .github/
│   └── workflows/
│       └── ci.yml
│
├── src/
│   ├── cache/
│   ├── config/
│   ├── controllers/
│   ├── logger/
│   ├── middleware/
│   ├── routes/
│   ├── services/
│   ├── tests/
│   └── utils/
│
├── server.js
├── package.json
├── render.yaml
└── README.md
```

---

# ⚙️ Installation

### Clone the repository

```bash
git clone https://github.com/Ishar007/page-pulse.git
```

### Install dependencies

```bash
npm install
```

### Create a `.env` file

```env
PORT=5000
REQUEST_TIMEOUT=10000
CACHE_TTL=300
MAX_CONCURRENT=20
```

### Start the development server

```bash
npm run dev
```

---

# 📡 API

## POST `/api/audit`

### Request

```json
{
  "url": "https://google.com"
}
```

### Successful Response

```json
{
  "requestId": "uuid",
  "success": true,
  "url": "https://google.com",
  "status": 200,
  "title": "Google",
  "responseTime": 267,
  "cached": false
}
```

---

## 🧪 Running Tests

```bash
npm test
```

---

# 🚀 Continuous Integration

GitHub Actions automatically:

- Install project dependencies
- Execute all unit tests
- Validate every push and pull request to the `main` branch

---

# 📸 Screenshots

> Add your screenshots inside an `assets` folder.

### API Response

```text
assets/api-response.png
```

```md
![API Response](assets/api-response.png)
```

---

### GitHub Actions

```text
assets/github-actions.png
```

```md
![GitHub Actions](assets/github-actions.png)
```

---

### Render Deployment

```text
assets/render-deployment.png
```

```md
![Render Deployment](assets/render-deployment.png)
```

---

# 🚀 Future Improvements

- Redis Distributed Cache
- Authentication & Authorization
- Docker Support
- Kubernetes Deployment
- Audit History
- Scheduled Website Audits
- Email Notifications
- Dashboard & Analytics

---

# 👨‍💻 Author

**Ishar Roy**

B.Tech – Computer Science & Engineering

Future Institute of Engineering and Management

---

## ⭐ If you found this project helpful, consider giving it a star!