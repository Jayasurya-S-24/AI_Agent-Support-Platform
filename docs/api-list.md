# API List

## Base URL

```text
http://127.0.0.1:5000/api
```

## Authentication APIs

### Signup
- **Endpoint:** `/auth/signup`
- **Method:** `POST`
- **Access:** Public

#### Request
```json
{
  "name": "Jayasurya",
  "email": "jaya@example.com",
  "password": "123456",
  "role": "CUSTOMER"
}
```

#### Response
```json
{
  "message": "User created successfully"
}
```

---

### Login
- **Endpoint:** `/auth/login`
- **Method:** `POST`
- **Access:** Public

#### Request
```json
{
  "email": "jaya@example.com",
  "password": "123456"
}
```

#### Response
```json
{
  "token": "jwt_token_here",
  "role": "CUSTOMER",
  "user": {
    "id": 1,
    "name": "Jayasurya",
    "email": "jaya@example.com"
  }
}
```

## Ticket APIs

### Create Ticket
- **Endpoint:** `/tickets/`
- **Method:** `POST`
- **Access:** Customer

#### Request
```json
{
  "customer_id": 12,
  "customer_email": "customer@example.com",
  "subject": "Refund not received",
  "description": "I returned the item but refund is not credited",
  "source_channel": "portal"
}
```

#### Response
```json
{
  "ticket_id": 101,
  "customer_email": "customer@example.com",
  "subject": "Refund not received",
  "priority": "MEDIUM",
  "assigned_team": "EMAIL_TEAM",
  "status": "OPEN",
  "jira_key": "SUP-22"
}
```

---

### Get My Tickets
- **Endpoint:** `/tickets/my`
- **Method:** `GET`
- **Access:** Customer

#### Response
```json
[
  {
    "ticket_id": 101,
    "subject": "Refund not received",
    "priority": "MEDIUM",
    "status": "OPEN",
    "assigned_team": "EMAIL_TEAM"
  }
]
```

---

### Get All Tickets
- **Endpoint:** `/tickets/`
- **Method:** `GET`
- **Access:** Admin

#### Response
```json
[
  {
    "ticket_id": 101,
    "subject": "Refund not received",
    "priority": "MEDIUM",
    "status": "OPEN"
  }
]
```

---

### Get Ticket Details
- **Endpoint:** `/tickets/<ticket_id>`
- **Method:** `GET`
- **Access:** Admin / Team / Customer (own ticket)

#### Response
```json
{
  "ticket_id": 101,
  "subject": "Refund not received",
  "description": "I returned the item but refund is not credited",
  "priority": "MEDIUM",
  "status": "OPEN",
  "assigned_team": "EMAIL_TEAM",
  "jira_key": "SUP-22"
}
```

---

### Update Ticket Status
- **Endpoint:** `/tickets/<ticket_id>/status`
- **Method:** `PUT`
- **Access:** Admin / Assigned Team

#### Request
```json
{
  "status": "RESOLVED"
}
```

#### Response
```json
{
  "message": "Ticket status updated successfully"
}
```

## Admin APIs

### Dashboard Summary
- **Endpoint:** `/admin/dashboard`
- **Method:** `GET`
- **Access:** Admin

#### Response
```json
{
  "total_tickets": 120,
  "open_tickets": 45,
  "resolved_tickets": 75,
  "medium_priority": 22,
  "high_priority": 15,
  "critical_priority": 8
}
```

---

### Manage Users
- **Endpoint:** `/admin/users`
- **Method:** `GET`
- **Access:** Admin

#### Response
```json
[
  {
    "id": 1,
    "name": "Admin User",
    "email": "admin@example.com",
    "role": "ADMIN"
  }
]
```

## Analytics APIs

### Get Analytics Overview
- **Endpoint:** `/analytics/overview`
- **Method:** `GET`
- **Access:** Admin

#### Response
```json
{
  "tickets_by_priority": {
    "LOW": 10,
    "MEDIUM": 22,
    "HIGH": 15,
    "CRITICAL": 8
  },
  "tickets_by_status": {
    "OPEN": 45,
    "IN_PROGRESS": 20,
    "RESOLVED": 75
  }
}
```

## Chatbot APIs

### Send Chat Message
- **Endpoint:** `/chatbot/message`
- **Method:** `POST`
- **Access:** Customer

#### Request
```json
{
  "message": "Where is my refund?"
}
```

#### Response
```json
{
  "reply": "Your refund complaint is being reviewed. Please share your order ID for faster help."
}
```

## AI APIs

### Analyze Ticket
- **Endpoint:** `/ai/analyze`
- **Method:** `POST`
- **Access:** Internal / Admin Testing

#### Request
```json
{
  "subject": "Refund not received",
  "description": "Refund pending for more than 10 days"
}
```

#### Response
```json
{
  "category": "REFUND",
  "priority": "MEDIUM",
  "summary": "Refund issue with moderate urgency.",
  "confidence_score": 0.91
}
```

## Integration APIs

### External Intake / Integration
- **Endpoint:** `/integrations/webhook/ticket`
- **Method:** `POST`
- **Access:** Internal Integration

### Jira API
Used internally by backend service layer.

- **External Endpoint:** `POST /rest/api/3/issue`
- **Used In:** `services/jira_service.py`