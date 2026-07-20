# Setup Guide

## Prerequisites

Make sure the following are installed:
- Python 3.10+
- Node.js 18+
- PostgreSQL
- Git
- Optional: n8n

## Backend Setup

```bash
cd backend
python -m venv venv
```

### Activate virtual environment

#### Windows PowerShell
```powershell
.\venv\Scripts\Activate.ps1
```

#### Windows CMD
```cmd
venv\Scripts\activate
```

#### Git Bash / Linux / macOS
```bash
source venv/bin/activate
```

## Install Python dependencies

```bash
pip install -r requirements.txt
```

## Create `.env`

```env
SECRET_KEY=your_generated_secret_key
DATABASE_URL=postgresql://postgres:yourpassword@localhost:5432/support_platform
OPENAI_API_KEY=your_openai_key
GEMINI_API_KEY=your_gemini_key
HUGGINGFACE_API_KEY=your_hf_key
JIRA_BASE_URL=https://yourcompany.atlassian.net
JIRA_EMAIL=your_email@example.com
JIRA_API_TOKEN=your_jira_api_token
JIRA_PROJECT_KEY=SUP
```

## Create database

```bash
createdb -U postgres support_platform
```

## Apply schema

```bash
psql -U postgres -d support_platform -f database/schema.sql
```

## Optional seed data

```bash
psql -U postgres -d support_platform -f database/seed.sql
```

## Run backend

### Windows PowerShell
```powershell
$env:FLASK_APP="app.py"
$env:FLASK_ENV="development"
flask run
```

### Windows CMD
```cmd
set FLASK_APP=app.py
set FLASK_ENV=development
flask run
```

### Git Bash / Linux / macOS
```bash
export FLASK_APP=app.py
export FLASK_ENV=development
flask run
```

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

## Default local URLs

- Frontend: `http://localhost:5173`
- Backend: `http://127.0.0.1:5000`

## Notes

- Add CORS in backend if frontend runs on a separate port.
- Store all API keys only in backend `.env`.
- Do not expose Jira, OpenAI, Gemini, or HuggingFace keys in frontend code.