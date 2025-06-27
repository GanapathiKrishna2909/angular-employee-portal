# Employee Management Portal

A full-featured enterprise employee management portal built with Angular 17, featuring real-time dashboards, employee lifecycle management, attendance tracking, leave management, and reporting capabilities.

## Features

- **Dashboard** — KPI cards with live metrics, charts (headcount, attendance, leave trends), quick action widgets
- **Employee Management** — Full CRUD for employees, department management, org chart, bulk operations
- **Attendance Tracking** — Daily check-in/out, shift management, overtime calculation, anomaly alerts
- **Leave Management** — Leave requests, multi-level approvals, leave balance tracker, holiday calendar
- **Reports** — Configurable report generator with CSV/PDF export, scheduled delivery
- **Authentication** — JWT-based auth with role-based access control (RBAC), SSO support
- **Notifications** — In-app and email notifications for approvals, reminders

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Angular 17 (standalone components + modules) |
| Language | TypeScript 5.2 |
| State Management | RxJS + NgRx Signals |
| UI Components | Angular Material 17 |
| Charts | Chart.js 4 via ng2-charts |
| Forms | Angular Reactive Forms |
| HTTP | Angular HttpClient with interceptors |
| Routing | Angular Router with lazy-loading |
| Styling | SCSS with Angular Material theming |
| Testing | Jest + Angular Testing Library |
| Containerization | Docker + Nginx |
| CI/CD | GitHub Actions |

## Project Structure

```
src/
├── app/
│   ├── core/                   # Singleton services, guards, interceptors
│   │   ├── auth.guard.ts
│   │   ├── auth.interceptor.ts
│   │   ├── auth.service.ts
│   │   └── api.service.ts
│   ├── shared/                 # Reusable components, pipes, directives
│   │   ├── header/
│   │   ├── sidebar/
│   │   ├── footer/
│   │   ├── pipes/
│   │   └── directives/
│   └── features/               # Feature modules (lazy loaded)
│       ├── dashboard/
│       ├── employees/
│       ├── attendance/
│       ├── leave-management/
│       └── reports/
├── environments/
│   ├── environment.ts
│   └── environment.prod.ts
└── assets/
```

## Getting Started

### Prerequisites

- Node.js >= 18.x
- npm >= 9.x
- Angular CLI >= 17.x

### Installation

```bash
git clone https://github.com/your-org/angular-employee-portal.git
cd angular-employee-portal
npm install
```

### Development Server

```bash
ng serve
```
Navigate to `http://localhost:4200`.

### Build

```bash
# Development
ng build

# Production
ng build --configuration production
```

### Docker

```bash
docker build -t employee-portal .
docker run -p 80:80 employee-portal
```

### Running Tests

```bash
ng test
ng e2e
```

## Environment Configuration

Copy `src/environments/environment.ts` and update API endpoints:

```typescript
export const environment = {
  production: false,
  apiUrl: 'https://api.your-domain.com',
  wsUrl: 'wss://api.your-domain.com',
};
```

## API Integration

The portal integrates with a RESTful backend. Configure `src/environments/environment.ts` with your API base URL. The `ApiService` handles all HTTP operations with automatic retry, caching, and error normalization.

## Role-Based Access

| Role | Permissions |
|------|------------|
| Admin | Full access |
| HR Manager | Employee CRUD, leave approvals, reports |
| Manager | Team attendance, leave approvals for direct reports |
| Employee | Own profile, leave requests, attendance |

## License

MIT

// Updated: 2023-05-26

// Updated: 2023-07-17

// Updated: 2023-10-17

// Updated: 2023-10-26

// Updated: 2024-01-04

// Updated: 2024-07-15

// Updated: 2024-07-17

// Updated: 2024-08-05

// Updated: 2024-08-20

// Updated: 2024-08-29

// Updated: 2024-10-07

// Updated: 2024-10-15

// Updated: 2024-10-16

// Updated: 2025-02-20

// Updated: 2025-03-28

// Updated: 2025-04-12

// Updated: 2025-05-05

// Updated: 2025-06-27
