# Hospital Evaluation Analytics System

## Overview

This is a backend REST API system for analyzing patient evaluations of hospital employees and departments. The system provides ranking and statistical analytics on employee performance and department ratings based on patient feedback collected at various hospital touchpoints.

**Core Purpose**: Enable hospital administrators to track and analyze patient satisfaction through employee ratings and department performance metrics.

**Technology Stack**:
- Runtime: Node.js with TypeScript
- Web Framework: Express.js
- Database: Oracle Database
- Development: ts-node, nodemon for hot-reload

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### 1. Application Layer Architecture

**Pattern**: Layered MVC Architecture with separation of concerns

The application follows a clean, layered architecture pattern:

- **Controllers** (`src/controllers/`) - Handle HTTP requests/responses, input validation, and route logic
- **Services** (`src/services/`) - Contain business logic and orchestrate repository calls
- **Repositories** (`src/repositories/`) - Manage database queries and data access
- **Models** (`src/models/`) - Define TypeScript interfaces for type safety
- **Routes** (`src/routes/`) - Define API endpoints and map to controllers
- **Middlewares** (`src/middlewares/`) - Handle cross-cutting concerns (error handling)

**Rationale**: This separation ensures maintainability, testability, and clear responsibilities. Each layer has a single purpose and can be modified independently.

**Alternative Considered**: Monolithic controller approach was rejected in favor of proper separation to support future scaling and testing.

### 2. Database Architecture

**Solution**: Oracle Database with connection pooling

The system uses Oracle Database as the primary data store with a connection pool pattern for efficient connection management:

- Pool configuration supports 2-10 concurrent connections (configurable)
- Singleton database class manages pool lifecycle
- Connections are acquired per-request and released immediately after use

**Database Schema** (inferred from queries):
- `funcionarios` (employees) - id, nome, cargo, setor_id, ativo, data_cadastro
- `setores` (departments) - id, nome, descricao, ativo, data_cadastro
- `avaliacoes` (evaluations) - id, funcionario_id, nota, comentario, data_avaliacao, ponto_coleta

**Relationships**:
- Employees belong to Departments (many-to-one)
- Evaluations belong to Employees (many-to-one)

**Rationale**: Oracle Database chosen for enterprise-grade reliability, complex analytical query support, and likely organizational requirement. Connection pooling prevents connection exhaustion and improves performance.

### 3. API Design

**Pattern**: RESTful JSON API with consistent response structure

All responses follow this structure:
```json
{
  "success": boolean,
  "data": object | array,
  "error": { "message": string } (on failure)
}
```

**Endpoints**:

*Employee Analytics*:
- `GET /api/funcionarios/ranking` - Combined best/worst employee rankings
- `GET /api/funcionarios/melhores` - Top-rated employees
- `GET /api/funcionarios/piores` - Lowest-rated employees
- `GET /api/funcionarios/total-ativos` - Active employee count

*Department Analytics*:
- `GET /api/setores/mais-avaliados` - Highest-rated departments (supports date filtering)
- `GET /api/setores/media-geral` - Average ratings per department
- `GET /api/setores/total-avaliacoes` - Evaluation counts per department
- `GET /api/setores` - List all departments

**Query Parameters**: Most endpoints support `limit` parameter for result pagination (default: 10)

**Rationale**: RESTful design provides predictable, intuitive API structure. Consistent response format simplifies client integration.

### 4. Error Handling Strategy

**Solution**: Centralized error handling middleware with environment-aware responses

- Global error handler catches all unhandled errors
- 404 handler for undefined routes
- Development mode includes stack traces; production mode omits them
- Structured error logging with context (path, method, status)

**Rationale**: Centralized error handling prevents code duplication and ensures consistent error responses. Environment-based stack trace exposure balances debugging needs with security.

### 5. Configuration Management

**Solution**: Environment variables via dotenv

Configuration externalized through environment variables:
- `ORACLE_USER` - Database username
- `ORACLE_PASSWORD` - Database password
- `ORACLE_CONNECTION_STRING` - Database connection string
- `ORACLE_POOL_MIN/MAX/INCREMENT` - Pool configuration
- `PORT` - Server port (default: 5000)
- `NODE_ENV` - Environment mode

**Rationale**: Environment variables allow different configurations per environment (dev/staging/prod) without code changes, following twelve-factor app principles.

### 6. Type Safety

**Solution**: Full TypeScript implementation with strict mode

- Strict type checking enabled
- Interface definitions for all data models
- Type-safe request/response handling
- Compile-time error detection

**Rationale**: TypeScript prevents runtime type errors, improves IDE support, serves as inline documentation, and catches errors during development.

### 7. Development Workflow

**Solution**: Hot-reload development server with TypeScript compilation

- `npm run dev` - Development mode with nodemon watching TypeScript files
- `npm run build` - Compile TypeScript to JavaScript
- `npm start` - Run compiled production build

**Rationale**: Hot-reload accelerates development by automatically restarting on file changes. Separate build step creates optimized production artifacts.

## External Dependencies

### Database
- **Oracle Database** - Primary relational database
  - Requires Oracle client libraries (oracledb npm package)
  - Connection via connection string (TNS or Easy Connect format)
  - Supports enterprise features like connection pooling

### Runtime & Framework
- **Node.js** - JavaScript runtime (ES2020 target)
- **Express.js v5** - Web application framework
  - CORS middleware for cross-origin requests
  - JSON body parsing
  - URL-encoded form parsing

### Validation & Type Safety
- **express-validator v7** - Request validation (imported but not yet implemented in visible code)
- **TypeScript v5** - Static type checking

### Development Tools
- **ts-node** - TypeScript execution for Node.js
- **nodemon** - File watcher for auto-restart during development

### Environment Configuration
- **dotenv** - Environment variable loading from `.env` files

**No External APIs**: This system does not currently integrate with external third-party APIs or services beyond the Oracle Database.

**Production Requirements**:
- Oracle Database instance (version 12c+ recommended for used SQL features)
- Oracle Instant Client libraries installed on host system
- Environment variables configured for database connection
- Node.js runtime (version supporting ES2020)