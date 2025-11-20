# Trust-Minimized Voting Platform

A privacy-preserving, auditable voting and candidate-transparency platform built with Rust, React, and PostgreSQL.

## Overview

This platform provides:
- **Candidate Transparency**: Verified candidate backgrounds with full provenance tracking
- **Privacy-Preserving Voting**: Cryptographic vote commitments that hide vote content from servers
- **Verifiable Results**: Merkle tree-based ledger with cryptographic proofs of inclusion
- **Privacy-First Analytics**: Differential privacy for aggregated insights without exposing individual data

## Architecture

### Backend (Rust + Axum)
- **Web Framework**: Axum for async HTTP handling
- **Database**: PostgreSQL with Diesel ORM
- **Caching**: Redis with connection pooling
- **Cryptography**: SHA-256 hashing, Merkle trees for tamper-evidence
- **Privacy**: Differential privacy for analytics aggregation

### Frontend (React + TypeScript)
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite for fast development and building
- **Styling**: Tailwind CSS for responsive design
- **State Management**: React Query for server state, Zustand for client state

### Infrastructure
- **Containerization**: Docker with multi-stage builds
- **Orchestration**: Kubernetes with horizontal pod autoscaling
- **Database**: PostgreSQL with PgBouncer connection pooling
- **Caching**: Redis for performance optimization

## Quick Start

### Prerequisites
- Docker and Docker Compose
- Node.js 18+ (for local frontend development)
- Rust 1.75+ (for local backend development)

### Local Development with Docker

1. Clone the repository:
```bash
git clone <repository-url>
cd voting-platform
```

2. Copy environment variables:
```bash
cp .env.example .env
# Edit .env with your configuration
```

3. Start all services:
```bash
docker-compose up -d
```

4. Access the application:
- Frontend: http://localhost:3000
- Backend API: http://localhost:8080
- Health Check: http://localhost:8080/health

### Local Development (Native)

#### Backend
```bash
cd backend
cargo build
cargo run
```

#### Frontend
```bash
cd frontend
npm install
npm run dev
```

## API Documentation

### Candidate Endpoints

#### Search Candidates
```http
GET /candidates?query=john&party=Democratic&limit=20&offset=0
```

#### Get Candidate Details
```http
GET /candidates/{candidate_id}
```

### Voting Endpoints

#### Submit Vote (Privacy-Preserving)
```http
POST /vote
Content-Type: application/json

{
  "commitment": "sha256_hash_of_vote_plus_nonce"
}
```

Response:
```json
{
  "vote_id": "uuid",
  "commitment": "sha256_hash",
  "timestamp": "2024-01-01T00:00:00Z"
}
```

#### Get Vote Proof
```http
GET /proof/{vote_id}
```

#### Get Ledger Blocks
```http
GET /ledger/blocks?limit=10&offset=0
```

### Analytics Endpoints

#### Submit Feedback (Privacy-Preserving)
```http
POST /feedback
Content-Type: application/json

{
  "commitment": "optional_vote_commitment",
  "feedback_type": "sentiment|preference|issue_importance",
  "content": {
    "sentiment": "positive",
    "candidate": "Candidate A",
    "issue": "Economy",
    "importance": 8.5
  }
}
```

#### Get Analytics Summary
```http
GET /analytics/summary
```

## Privacy and Security

### Cryptographic Guarantees
- **Vote Privacy**: Votes are committed using SHA-256 with random nonces
- **Tamper Evidence**: Merkle tree proofs ensure votes cannot be altered
- **Verifiability**: Anyone can verify their vote was included in the ledger

### Differential Privacy
- **Epsilon (ε)**: 1.0 (reasonable privacy guarantee)
- **Delta (δ)**: 1e-6 (low probability of privacy breach)
- **Aggregation Threshold**: 10 (minimum group size for publishing)

### Data Retention
- Vote commitments: Permanent (for auditability)
- Merkle proofs: Permanent (for verification)
- Analytics data: 90 days (for privacy)
- Personal data: Never collected

## Deployment

### Docker Compose (Development)
```bash
docker-compose up -d
```

### Kubernetes (Production)
```bash
# Apply all Kubernetes manifests
kubectl apply -f k8s/

# Check deployment status
kubectl get pods -n voting-platform

# Check services
kubectl get services -n voting-platform
```

### Scaling
The platform supports horizontal scaling:
- Backend: 3-10 replicas with HPA
- Frontend: 2-8 replicas with HPA
- Database: Read replicas for scaling reads
- Cache: Redis clustering for scaling cache

## Testing

### Unit Tests
```bash
# Backend tests
cargo test

# Frontend tests
npm test
```

### Load Testing
```bash
# Install k6
brew install k6

# Run load test
k6 run tests/load-test.js

# Run spike test
k6 run tests/spike-test.js
```

### Performance Targets
- **Response Time**: p95 < 300ms, p99 < 500ms
- **Throughput**: >1,000,000 requests/day
- **Availability**: 99.9% uptime
- **Error Rate**: <1%

## Monitoring

### Health Checks
- `/health` - Application health
- Database connection health
- Redis connection health

### Metrics (Prometheus)
- Request latency and throughput
- Error rates by endpoint
- Database query performance
- Cache hit rates

### Logging
Structured logging with tracing for:
- Request/response logging
- Error tracking
- Performance monitoring
- Security events

## Legal and Compliance

### Important Disclaimers
- **Not a Certified Election System**: This system is NOT certified for binding public elections
- **Legal Consultation Required**: Consult qualified legal counsel before deployment
- **Jurisdictional Compliance**: Ensure compliance with local laws and regulations
- **Privacy Laws**: Comply with GDPR, CCPA, and other applicable privacy laws

### Consent and Transparency
- Clear consent flows for all data collection
- Transparent privacy policy with DP parameters
- User rights for data access and deletion
- Public transparency reports

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Ensure all tests pass
6. Submit a pull request

## License

[Specify your license here]

## Support

For issues and questions:
- Create an issue in the repository
- Check existing documentation
- Review the threat model and security guidelines