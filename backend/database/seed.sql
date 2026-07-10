-- USERS
INSERT INTO users (name, email, password_hash, role, is_active) VALUES
('Admin User','admin@example.com','hashed-password','ADMIN',TRUE),
('Call Agent','call@example.com','hashed-password','CALL_TEAM',TRUE),
('Email Agent','email@example.com','hashed-password','EMAIL_TEAM',TRUE),
('John Customer','john@example.com','hashed-password','CUSTOMER',TRUE);

-- TICKETS
INSERT INTO tickets (customer_id, customer_email, subject, description, source_channel, category, priority, status, assigned_team, jira_key, mail_status) VALUES
(4,'john@example.com','Refund Delay','Refund not received after 10 days.','WEB','Refund','MEDIUM','OPEN','EMAIL_TEAM','SUP-101','PENDING'),
(4,'john@example.com','Payment Failed','Amount deducted twice.','WEB','Payment','HIGH','OPEN','CALL_TEAM','SUP-102','PENDING'),
(4,'john@example.com','Order Delayed','Package not delivered.','CHAT','Delivery','LOW','OPEN','EMAIL_TEAM','SUP-103','PENDING');

-- AI RESULTS
INSERT INTO ai_results (ticket_id, predicted_category, predicted_priority, confidence_score, duplicate_score, summary, suggested_reply) VALUES
(1,'Refund','MEDIUM',0.96,0.05,'Refund delay','Refund is being checked.'),
(2,'Payment','HIGH',0.99,0.02,'Duplicate payment','Issue escalated.'),
(3,'Delivery','LOW',0.91,0.10,'Delivery delay','Courier contacted.');

-- TICKET MESSAGES
INSERT INTO ticket_messages (ticket_id, sender_type, content) VALUES
(1,'CUSTOMER','My refund is delayed.'),
(2,'CUSTOMER','I was charged twice.'),
(3,'CUSTOMER','Where is my order?');

-- AUDIT LOGS
INSERT INTO audit_logs (action, actor_id, ticket_id, details) VALUES
('TICKET_CREATED',4,1,'Refund ticket created.'),
('TICKET_CREATED',4,2,'Payment ticket created.'),
('TICKET_CREATED',4,3,'Delivery ticket created.');