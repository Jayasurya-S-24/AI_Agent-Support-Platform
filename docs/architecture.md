# Smart Support Platform Architecture

## Overview

The Smart Support Platform is an AI-assisted complaint and ticket handling system designed for an e-commerce business. It provides role-based dashboards for Admin, Call Centre Team, Email Team, and Customers.

The platform combines a React frontend, Flask backend, PostgreSQL database, AI/NLP services, Jira integration, and optional n8n workflows for automation-related tasks.

## Core Components

### Frontend
- Built with React.js and Vite
- Tailwind CSS for UI styling
- Role-based dashboards and protected routes
- Separate pages and components for admin, call team, email team, and customer portal

### Backend
- Built with Flask
- REST API architecture
- JWT-based authentication and role-based access control
- Service layer for business logic
- Route layer for endpoint definitions

### Database
- PostgreSQL for persistent storage
- Stores users, tickets, ticket messages, AI results, and audit logs

### AI/NLP Layer
- Classification of complaint category
- Priority prediction
- Ticket summarization
- Duplicate complaint detection

### External Integrations
- Jira API for ticket creation and issue tracking
- n8n workflows for optional email and integration automations

## Role-Based Design

### Admin
- Monitors complete dashboard
- Tracks ticket volume and team performance
- Manages users
- Reviews AI feedback and Jira logs

### Call Centre Team
- Handles high-priority and critical tickets
- Works with escalated cases
- Adds call notes and resolution updates

### Email Team
- Handles medium-priority tickets
- Reviews ticket threads and drafts
- Sends customer replies or uses automation where needed

### Customer
- Registers and logs in
- Raises complaints
- Tracks complaint status
- Interacts with chatbot support

## Complaint Lifecycle

1. Customer raises a complaint from frontend.
2. Frontend sends complaint data to backend.
3. Backend validates the request.
4. AI classifies issue type and priority.
5. Ticket is stored in PostgreSQL.
6. Jira issue is created from backend.
7. Ticket is assigned to the correct team.
8. Dashboard views update according to role permissions.
9. Optional automation can be triggered through n8n for workflow-specific tasks.

## High-Level Flow

```mermaid
flowchart TD
    A[Customer Portal / Team Dashboard / Admin Panel] --> B[React Frontend]
    B --> C[Flask API]
    C --> D[Auth Service]
    C --> E[Ticket Service]
    C --> F[AI Service]
    C --> G[Analytics Service]
    E --> H[PostgreSQL]
    F --> H
    G --> H
    E --> I[Jira API]
    E --> J[n8n Webhook]
```

## Backend Layering

### Routes
Responsible for receiving HTTP requests and returning responses.

### Services
Responsible for business logic such as:
- ticket creation
- authentication
- AI processing
- analytics aggregation
- external integration calls

### Models
Represent database tables and schema structures.

### Middleware
Used for:
- token validation
- role-based authorization

## Architecture Notes

- Frontend directly communicates with Flask APIs.
- AI classification happens in backend before ticket assignment.
- Jira creation is handled from backend service code.
- n8n is not mandatory for every flow; it should be used only where automation is actually needed.