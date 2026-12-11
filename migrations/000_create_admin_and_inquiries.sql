-- Base tables for the admin portal and inquiry forms (local/dev bootstrap).
-- Run before 004_simple_form_limits.sql.

CREATE TABLE IF NOT EXISTS cpb_admin_users (
  user_id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  user_email VARCHAR(255) NOT NULL,
  user_password VARCHAR(255) NOT NULL,
  status ENUM('active', 'inactive') NOT NULL DEFAULT 'active',
  is_deleted TINYINT(1) NOT NULL DEFAULT 0,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (user_id),
  UNIQUE KEY admin_email (user_email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_520_ci;

CREATE TABLE IF NOT EXISTS cpb_contact_inquiries (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  full_name VARCHAR(120) NOT NULL,
  email VARCHAR(200) NOT NULL,
  country_code VARCHAR(8) NULL,
  mobile VARCHAR(20) NULL,
  budget VARCHAR(80) NULL,
  message TEXT NOT NULL,
  attachment_name VARCHAR(255) NULL,
  attachment_path VARCHAR(64) NULL,
  source VARCHAR(80) NOT NULL DEFAULT 'website',
  status VARCHAR(32) NOT NULL DEFAULT 'new',
  admin_email_status ENUM('pending', 'sent', 'failed') NULL,
  user_email_status ENUM('pending', 'sent', 'failed') NULL,
  created_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (id),
  KEY inquiry_created_at (created_at, id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_520_ci;
