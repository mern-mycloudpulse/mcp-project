-- Base career applications table (local/dev bootstrap).
-- Existing environments that already have cpb_career should skip this and
-- only apply 002_career_applications.sql + 003_career_experience_precision.sql.

CREATE TABLE IF NOT EXISTS cpb_career (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(200) NOT NULL,
  phone VARCHAR(32) NOT NULL,
  post VARCHAR(120) NOT NULL,
  message TEXT NOT NULL,
  resume VARCHAR(64) NOT NULL,
  experience_years DECIMAL(4,2) NULL,
  preferred_location VARCHAR(100) NULL,
  expected_salary_inr INT UNSIGNED NULL,
  current_salary_inr INT UNSIGNED NULL,
  privacy_acknowledged_at DATETIME NULL,
  resume_original_name VARCHAR(255) NULL,
  hr_email_status ENUM('pending', 'sent', 'failed') NULL,
  created_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (id),
  KEY career_created_at (created_at, id),
  KEY career_post (post)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_520_ci;

CREATE TABLE IF NOT EXISTS cpb_career_email_jobs (
  application_id INT NOT NULL,
  attempts TINYINT UNSIGNED NOT NULL DEFAULT 0,
  next_attempt_at DATETIME(3) DEFAULT CURRENT_TIMESTAMP(3),
  lease_token CHAR(36) DEFAULT NULL,
  PRIMARY KEY (application_id),
  KEY career_email_due (next_attempt_at, application_id)
) ENGINE=InnoDB;
