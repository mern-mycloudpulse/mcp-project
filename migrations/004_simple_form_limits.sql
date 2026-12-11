-- Input rules for the inquiry and career forms live in the tables.
-- The API saves form data as-is (empty fields become NULL); MySQL in strict mode
-- (set by src/lib/server/db.js) rejects missing, too-long, or invalid values and
-- the API returns 400. Existing rows must already satisfy these rules.

ALTER TABLE cpb_contact_inquiries
  MODIFY full_name VARCHAR(120) NOT NULL,
  MODIFY email VARCHAR(200) NOT NULL,
  MODIFY country_code VARCHAR(8) NULL,
  MODIFY mobile VARCHAR(20) NULL,
  MODIFY budget VARCHAR(80) NULL,
  MODIFY message TEXT NOT NULL,
  MODIFY attachment_name VARCHAR(255) NULL,
  MODIFY attachment_path VARCHAR(64) NULL,
  ADD CONSTRAINT inquiry_email_at CHECK (email LIKE '%@%');

ALTER TABLE cpb_career
  MODIFY name VARCHAR(120) NOT NULL,
  MODIFY email VARCHAR(200) NOT NULL,
  MODIFY phone VARCHAR(32) NOT NULL,
  MODIFY post VARCHAR(120) NOT NULL,
  MODIFY resume VARCHAR(64) NOT NULL DEFAULT '',
  MODIFY resume_original_name VARCHAR(255) NULL,
  ADD CONSTRAINT career_email_at CHECK (email LIKE '%@%');
