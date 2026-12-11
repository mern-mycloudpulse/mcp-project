CREATE TABLE IF NOT EXISTS cpb_inquiry_email_jobs (
  inquiry_id BIGINT UNSIGNED NOT NULL,
  recipient ENUM('admin', 'user') NOT NULL,
  attempts TINYINT UNSIGNED NOT NULL DEFAULT 0,
  next_attempt_at DATETIME(3) DEFAULT CURRENT_TIMESTAMP(3),
  lease_token CHAR(36) DEFAULT NULL,
  PRIMARY KEY (inquiry_id, recipient),
  KEY inquiry_email_due (next_attempt_at, inquiry_id)
) ENGINE=InnoDB;
