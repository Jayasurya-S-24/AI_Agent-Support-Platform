-- =========================
-- USERS TABLE
-- =========================
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    email VARCHAR(120) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL,
    is_active BOOLEAN DEFAULT TRUE
);

-- =========================
-- TICKETS TABLE
-- =========================
CREATE TABLE IF NOT EXISTS tickets (
    id SERIAL PRIMARY KEY,
    customer_id INTEGER REFERENCES users(id),
    customer_email VARCHAR(120) NOT NULL,
    subject VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    source_channel VARCHAR(50) NOT NULL,
    category VARCHAR(100),
    priority VARCHAR(20),
    status VARCHAR(30) DEFAULT 'OPEN',
    assigned_team VARCHAR(50),
    jira_key VARCHAR(50),
    duplicate_of INTEGER,
    mail_status VARCHAR(30) DEFAULT 'PENDING',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =========================
-- TICKET MESSAGES TABLE
-- =========================
CREATE TABLE IF NOT EXISTS ticket_messages (
    id SERIAL PRIMARY KEY,
    ticket_id INTEGER NOT NULL REFERENCES tickets(id) ON DELETE CASCADE,
    sender_type VARCHAR(30) NOT NULL,
    content TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =========================
-- AI RESULTS TABLE
-- =========================
CREATE TABLE IF NOT EXISTS ai_results (
    id SERIAL PRIMARY KEY,
    ticket_id INTEGER NOT NULL REFERENCES tickets(id) ON DELETE CASCADE,
    predicted_category VARCHAR(100),
    predicted_priority VARCHAR(20),
    confidence_score FLOAT,
    duplicate_score FLOAT,
    summary TEXT,
    suggested_reply TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =========================
-- AUDIT LOGS TABLE
-- =========================
CREATE TABLE IF NOT EXISTS audit_logs (
    id SERIAL PRIMARY KEY,
    action VARCHAR(100) NOT NULL,
    actor_id INTEGER REFERENCES users(id),
    ticket_id INTEGER REFERENCES tickets(id),
    details TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =====================================================
-- OPTIONAL INDEXES (Recommended)
-- =====================================================

CREATE INDEX IF NOT EXISTS idx_ticket_priority
ON tickets(priority);
CREATE INDEX IF NOT EXISTS idx_ticket_status
ON tickets(status);
CREATE INDEX IF NOT EXISTS idx_ticket_assigned_team
ON tickets(assigned_team);
CREATE INDEX IF NOT EXISTS idx_ticket_customer_email
ON tickets(customer_email);
CREATE INDEX IF NOT EXISTS idx_ai_ticket
ON ai_results(ticket_id);
CREATE INDEX IF NOT EXISTS idx_message_ticket
ON ticket_messages(ticket_id);
CREATE INDEX IF NOT EXISTS idx_audit_ticket
ON audit_logs(ticket_id);