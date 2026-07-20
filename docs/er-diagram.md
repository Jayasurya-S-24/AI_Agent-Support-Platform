# ER Diagram

## Overview

The database is designed to support authentication, ticket lifecycle management, AI outputs, complaint conversations, and audit logging.

## Entities

- users
- tickets
- ticket_messages
- ai_results
- audit_logs

## Mermaid ER Diagram

```mermaid
erDiagram
    USERS {
        int id PK
        string name
        string email
        string password_hash
        string role
        datetime created_at
    }

    TICKETS {
        int id PK
        int customer_id FK
        string customer_email
        string subject
        text description
        string source_channel
        string category
        string priority
        string status
        string assigned_team
        string jira_key
        datetime created_at
        datetime updated_at
    }

    TICKET_MESSAGES {
        int id PK
        int ticket_id FK
        int sender_id FK
        string sender_role
        text message
        datetime created_at
    }

    AI_RESULTS {
        int id PK
        int ticket_id FK
        string predicted_category
        string predicted_priority
        float confidence_score
        text summary
        text suggested_reply
        datetime created_at
    }

    AUDIT_LOGS {
        int id PK
        string action
        int actor_id FK
        int ticket_id FK
        text details
        datetime created_at
    }

    USERS ||--o{ TICKETS : raises
    USERS ||--o{ TICKET_MESSAGES : sends
    TICKETS ||--o{ TICKET_MESSAGES : contains
    TICKETS ||--|| AI_RESULTS : has
    USERS ||--o{ AUDIT_LOGS : performs
    TICKETS ||--o{ AUDIT_LOGS : generates
```

## Relationship Notes

- A customer user can raise multiple tickets.
- A ticket can contain multiple messages.
- Each ticket has one AI result record for summarized AI output.
- Audit logs capture which user performed what action on which ticket.