-- Fair Share - schema initial (MySQL 8.0.16+).
-- Execute une seule fois par MySQL, sur un volume vide : apres modification, docker compose down -v.

CREATE TABLE users (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  name          VARCHAR(100) NOT NULL,
  email         VARCHAR(255) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role          ENUM('stakeholder','lead') NOT NULL,
  created_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE cycles (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  name          VARCHAR(100) NOT NULL,
  start_date    DATE NOT NULL,
  end_date      DATE NOT NULL,
  capacity_days DECIMAL(6,1) NOT NULL,
  created_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CHECK (end_date >= start_date),
  CHECK (capacity_days > 0)
);

CREATE TABLE requests (
  id               INT AUTO_INCREMENT PRIMARY KEY,
  requester_id     INT NOT NULL,
  cycle_id         INT NULL,
  title            VARCHAR(150) NOT NULL,
  problem          TEXT NOT NULL,
  goal             TEXT NOT NULL,
  expected_value   TEXT NULL,
  reach            INT NOT NULL,
  impact           DECIMAL(3,2) NOT NULL,
  desired_deadline DATE NULL,
  deadline_reason  TEXT NULL,
  effort_days      DECIMAL(5,1) NULL,
  confidence       TINYINT NULL,
  score            DECIMAL(10,2) NULL,
  status           ENUM('submitted','estimated','accepted','deferred','rejected') NOT NULL DEFAULT 'submitted',
  created_at       DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at       DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (requester_id) REFERENCES users(id)  ON DELETE RESTRICT,
  FOREIGN KEY (cycle_id)     REFERENCES cycles(id) ON DELETE RESTRICT,
  CHECK (reach >= 1),
  CHECK (impact IN (0.25, 0.5, 1, 2, 3)),
  CHECK (desired_deadline IS NULL OR deadline_reason IS NOT NULL),
  CHECK (effort_days IS NULL OR effort_days > 0),
  CHECK (confidence IS NULL OR confidence IN (50, 80, 100)),
  INDEX idx_requests_status_score (status, score),
  INDEX idx_requests_cycle (cycle_id)
);

CREATE TABLE decisions (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  request_id INT NOT NULL,
  decided_by INT NOT NULL,
  cycle_id   INT NULL,
  decision   ENUM('accepted','deferred','rejected') NOT NULL,
  reason     TEXT NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (request_id) REFERENCES requests(id) ON DELETE CASCADE,
  FOREIGN KEY (decided_by) REFERENCES users(id)    ON DELETE RESTRICT,
  FOREIGN KEY (cycle_id)   REFERENCES cycles(id)   ON DELETE SET NULL
);
