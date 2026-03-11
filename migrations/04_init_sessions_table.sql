-- 创建会话表
CREATE TABLE IF NOT EXISTS sessions (
  sid VARCHAR(32) PRIMARY KEY,
  sess JSON NOT NULL,
  expired DATETIME NOT NULL
);

-- 创建过期时间索引
CREATE INDEX IF NOT EXISTS idx_sessions_expired ON sessions(expired);
