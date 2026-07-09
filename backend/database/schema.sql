CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name VARCHAR(120) NOT NULL,
    email VARCHAR(120) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL,
    is_active BOOLEAN DEFAULT 1
);

CREATE TABLE IF NOT EXISTS tickets (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    customer_id INTEGER,
    subject VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    source_channel VARCHAR(50) NOT NULL,
    category VARCHAR(100),
    priority VARCHAR(20),
    status VARCHAR(30) DEFAULT 'OPEN',
    assigned_team VARCHAR(50),
    jira_key VARCHAR(50),
    duplicate_of INTEGER,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS ticket_messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ticket_id INTEGER NOT NULL,
    sender_type VARCHAR(30) NOT NULL,
    content TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS ai_results (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ticket_id INTEGER NOT NULL,
    predicted_category VARCHAR(100),
    predicted_priority VARCHAR(20),
    confidence_score FLOAT,
    duplicate_score FLOAT,
    summary TEXT,
    suggested_reply TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS audit_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    action VARCHAR(100) NOT NULL,
    actor_id INTEGER,
    ticket_id INTEGER,
    details TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
ALTER TABLE tickets ADD COLUMN customer_email VARCHAR(120);
ALTER TABLE tickets ADD COLUMN customer_email VARCHAR(120) NOT NULL DEFAULT '';
ALTER TABLE tickets ADD COLUMN mail_status VARCHAR(30) DEFAULT 'PENDING';