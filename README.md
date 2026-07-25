# 🤖 Orquent AI Agent Support Platform

> AI-powered omnichannel customer support platform that automates ticket classification, prioritization, routing, and resolution using intelligent workflows and enterprise integrations.

---

## 📖 Overview

The **AI Agent Support Platform** streamlines customer support by bringing emails, calls, chats, and customer requests into one centralized platform.

Using AI, the system automatically:

- 🏷️ Classifies support tickets
- ⚡ Prioritizes requests
- 📝 Generates complaint summaries
- 🔀 Routes tickets to the right team
- 📊 Provides real-time analytics
- 🤖 Assists users through an AI chatbot

---

## ✨ Features

- 🤖 AI Ticket Classification
- ⚡ Smart Ticket Prioritization
- 📝 AI Complaint Summarization
- 🔁 Duplicate Ticket Detection
- 👥 Role-Based Access Control (RBAC)
- 📧 Automated Email Workflows
- 🎫 Jira Integration
- 💬 AI Customer Chatbot
- 📊 Analytics Dashboard
- 🔒 Secure Session Authentication

---

## 👥 User Roles

| Role | Responsibilities |
|------|------------------|
| 👑 Admin | Manage users, monitor tickets, analytics, platform settings |
| 📞 Call Centre | Handle high-priority tickets, escalations, call notes |
| 📧 Email Team | Process medium-priority tickets and AI-generated emails |
| 🙋 Customer | Raise complaints, track tickets, interact with AI chatbot |

---

## 🏗️ Architecture

```text
Customers
     │
     ▼
React + TypeScript
     │
     ▼
 Flask REST API
     │
     ▼
 PostgreSQL
     │
 ┌───┴───────────────┐
 │                   │
 ▼                   ▼
AI Services      Jira API
 │
 ▼
n8n Automation
```

---

# 🛠️ Tech Stack

### Frontend

<p>
<img src="https://skillicons.dev/icons?i=react,ts,vite,tailwind" />
</p>

### Backend

<p>
<img src="https://skillicons.dev/icons?i=python,flask,postgresql" />
</p>

### AI & Automation

<p>
<img src="https://skillicons.dev/icons?i=python" />
<img src="https://img.shields.io/badge/Hugging%20Face-FFD21E?style=for-the-badge&logo=huggingface&logoColor=black"/>
<img src="https://img.shields.io/badge/spaCy-09A3D5?style=for-the-badge"/>
<img src="https://img.shields.io/badge/OpenAI-412991?style=for-the-badge&logo=openai&logoColor=white"/>
<img src="https://img.shields.io/badge/Gemini-4285F4?style=for-the-badge&logo=google&logoColor=white"/>
<img src="https://img.shields.io/badge/n8n-EA4B71?style=for-the-badge&logo=n8n&logoColor=white"/>
</p>

### Tools & Integrations

<p>
<img src="https://skillicons.dev/icons?i=git,github,vscode" />
<img src="https://img.shields.io/badge/Jira-0052CC?style=for-the-badge&logo=jira&logoColor=white"/>
</p>

---

## 📂 Project Structure

```text
AI-Agent-Support-Platform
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

# 🚀 Getting Started

### Clone Repository

```bash
git clone <repository-url>
cd AI-Agent-Support-Platform
```

### Backend

```bash
cd backend

python -m venv venv

# Activate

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

**Frontend:** http://localhost:5173

**Backend:** http://127.0.0.1:5000

---

## 🔒 Security

- RBAC Authentication
- Protected Routes
- Backend Session Management
- Secure API Communication
- Input Validation
- XSS-aware Rendering

---

## 📈 Roadmap

- Sentiment Analysis
- Voice-to-Ticket Conversion
- Predictive SLA Alerts
- Multi-language Support
- AI Recommendation Engine
- Knowledge Base Generation
- Real-time Notifications

---

## 🤝 Contributing

```bash
# Create a new branch
git checkout -b feature/your-feature

# Commit changes
git commit -m "Add new feature"

# Push
git push origin feature/your-feature
```

Then open a Pull Request 🚀

---

## 📄 License

This project is intended for **educational, research, and portfolio** purposes.

---

⭐ If you found this project helpful, consider giving it a **Star** on GitHub!
