# 🚀 Page Pulse – Production-grade URL Audit Service

A production-ready backend service built with **Node.js** and **Express.js** that audits websites by fetching metadata, measuring response time, validating URLs, caching results, and exposing a REST API.

---

## 📌 Features

- URL Validation
- Website Health Audit
- Extract HTML Title
- Response Time Measurement
- HTTP Status Code
- Configurable Request Timeout
- In-memory Caching
- Rate Limiting
- Concurrency Control
- Structured Logging
- Unique Request IDs
- Unit Testing with Jest & Supertest
- GitHub Actions Continuous Integration
- Deployed on Render

---

## 🛠️ Tech Stack

- Node.js
- Express.js
- Axios
- Cheerio
- Zod
- Node Cache
- Winston
- Express Rate Limit
- p-limit
- UUID
- Jest
- Supertest
- GitHub Actions
- Render

---

## 📂 Project Structure

```
page-pulse/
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
├── .github/workflows/
├── server.js
├── package.json
├── render.yaml
└── README.md
```

---

## ⚙️ Installation

Clone the repository

```bash
git clone https://github.com/<your-github-username>/page-pulse.git
```

Install dependencies

```bash
npm install
```

Create a `.env` file

```env
PORT=5000
REQUEST_TIMEOUT=10000
CACHE_TTL=300
MAX_CONCURRENT=20
```

Run locally

```bash
npm run dev
```

---

## 📡 API Endpoint

### POST `/api/audit`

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

## 🚀 Continuous Integration

GitHub Actions automatically:

- Install dependencies
- Run unit tests
- Verify every push to `main`

---

## 🌐 Live Deployment

Render Deployment:

```
https://page-pulse-r2vl.onrender.com
```

---

## 👨‍💻 Author

**Ishar Roy**

B.Tech Computer Science & Engineering

Future Institute of Engineering and Management