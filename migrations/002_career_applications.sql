ALTER TABLE cpb_career
  MODIFY COLUMN phone VARCHAR(32)
    CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_520_ci NOT NULL,
  ADD COLUMN IF NOT EXISTS experience_years DECIMAL(3,1) NULL,
  ADD COLUMN IF NOT EXISTS preferred_location VARCHAR(100) NULL,
  ADD COLUMN IF NOT EXISTS expected_salary_inr INT UNSIGNED NULL,
  ADD COLUMN IF NOT EXISTS current_salary_inr INT UNSIGNED NULL,
  ADD COLUMN IF NOT EXISTS privacy_acknowledged_at DATETIME NULL,
  ADD COLUMN IF NOT EXISTS resume_original_name VARCHAR(255) NULL,
  ADD COLUMN IF NOT EXISTS hr_email_status ENUM('pending', 'sent', 'failed') NULL;
