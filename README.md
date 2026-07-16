# 🤖 AI Agent Support Platform

> An AI-powered omnichannel customer support platform for e-commerce that automates ticket classification, prioritization, routing, and resolution through intelligent workflows, role-based dashboards, and enterprise integrations.

---

## 📌 Overview

Modern customer support teams handle thousands of requests from emails, calls, chats, and customer portals. Manual ticket triage often leads to delayed responses, inconsistent prioritization, and missed service-level agreements (SLAs).

The **AI Agent Support Platform** centralizes customer interactions into a unified system and leverages AI to automatically classify, summarize, prioritize, and route support tickets to the appropriate teams.

---

## ✨ Key Features

* 🤖 AI-powered ticket classification and prioritization
* 📄 Automatic complaint summarization
* 🔁 Duplicate ticket detection
* 👥 Role-Based Access Control (RBAC)
* 📧 Email automation with n8n
* 🎫 Jira integration for enterprise ticket management
* 📊 Analytics dashboard with ticket insights
* 💬 AI chatbot for customer assistance
* 🔒 Secure authentication using backend-managed sessions
* 📈 Real-time ticket tracking and status management

---

## 👥 User Roles

### Administrator

* System overview
* User & role management
* Ticket monitoring
* Analytics dashboard
* Platform settings

### Call Centre Team

* High & Critical priority queue
* Customer call notes
* Ticket escalation
* AI-generated summaries

### Email Team

* Medium priority ticket queue
* AI-generated email drafts
* Email workflow automation
* Ticket updates

### Customer

* Raise complaints
* Track complaint status
* Complaint history
* AI chatbot support

---

## 🏗️ System Architecture

```text
Customers / Support Teams
            │
            ▼
React + TypeScript Frontend
            │
            ▼
Flask REST API
            │
            ▼
PostgreSQL Database
            │
 ┌──────────┴──────────┐
 │                     │
 ▼                     ▼
AI Services        Jira Integration
 │                     │
 └──────────┬──────────┘
            ▼
      n8n Workflows
```

---

## 🛠️ Technology Stack

### Frontend

* React 18
* TypeScript
* Vite
* Tailwind CSS
* React Router
* Axios
* React Hook Form
* Context API
* Lucide React

### Backend

* Flask
* SQLAlchemy
* PostgreSQL

### AI & Automation

* Hugging Face
* spaCy
* OpenAI / Gemini
* n8n

### Integrations

* Jira REST API

---

## 📁 Project Structure

```text
AI-Agent-Support-Platform/
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── routes/
│   ├── services/
│   ├── models/
│   ├── database/
│   └── app.py
│
└── README.md
```

---

## 🚀 Getting Started

### Clone Repository

```bash
git clone <repository-url>
cd AI-Agent-Support-Platform
```

### Backend

```bash
cd backend

python -m venv venv

# Windows
venv\Scripts\activate

# Linux / macOS
source venv/bin/activate

pip install -r requirements.txt

flask run
```

### Frontend

```bash
cd frontend

npm install

npm run dev
```

Frontend:

```
http://localhost:5173
```

Backend:

```
http://127.0.0.1:5000
```

---

## 🔐 Security

* Role-Based Access Control (RBAC)
* Protected Routes
* Secure backend-managed authentication
* Session-based authorization
* Input validation
* Secure API communication
* No JWT storage in localStorage
* XSS-aware rendering practices

---

## 📊 Future Enhancements

* AI-powered sentiment analysis
* Voice-to-ticket transcription
* Multi-language customer support
* Predictive SLA breach alerts
* Real-time notifications
* Advanced analytics dashboard
* AI recommendation engine
* Knowledge base generation

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch

```bash
git checkout -b feature/your-feature
```

3. Commit your changes

```bash
git commit -m "Add new feature"
```

4. Push to your branch

```bash
git push origin feature/your-feature
```

5. Open a Pull Request

---

## 📄 License

This project is developed for educational, research, and portfolio purposes. A production license may be added in future releases.

---


