-- ============================================================
--  Seed Data — portfolio_db
--  Run after schema: mysql -u root -p portfolio_db < database/seed.sql
-- ============================================================

USE portfolio_db;

INSERT INTO contacts (name, email, phone, message) VALUES
  (
    'Alice Johnson',
    'alice@example.com',
    '+91 98765 43210',
    'Hi Aditya! I saw your portfolio and I am really impressed. Would love to discuss a freelance React project with you.'
  ),
  (
    'Bob Smith',
    'bob.smith@example.com',
    NULL,
    'Great portfolio! I have an internship opportunity that might interest you. Please reach out when you get a chance.'
  ),
  (
    'Priya Sharma',
    'priya.sharma@example.com',
    '+91 77654 32109',
    'Hello! I am a fellow developer and I loved your project showcases, especially the LeetCode tracker. Would love to connect!'
  );
