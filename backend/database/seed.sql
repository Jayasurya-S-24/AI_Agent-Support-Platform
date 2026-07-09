INSERT INTO users (name, email, password_hash, role, is_active)
VALUES
('Admin User', 'admin@example.com', 'hashed-password', 'ADMIN', 1),
('Call Agent', 'call@example.com', 'hashed-password', 'CALL_TEAM', 1),
('Email Agent', 'email@example.com', 'hashed-password', 'EMAIL_TEAM', 1);