-- Email status columns used by the email queue (src/lib/server/emailQueue.js).
-- Only for databases created from the earlier 000_create_admin_and_inquiries.sql;
-- production already has these columns, so skip this file there.

ALTER TABLE cpb_contact_inquiries
  ADD COLUMN admin_email_status ENUM('pending', 'sent', 'failed') NULL,
  ADD COLUMN user_email_status ENUM('pending', 'sent', 'failed') NULL;
