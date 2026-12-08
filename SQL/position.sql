CREATE TABLE IF NOT EXISTS positions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  university TEXT NOT NULL,
  country TEXT NOT NULL,
  degree TEXT NOT NULL,
  fund TEXT NOT NULL,
  language TEXT NOT NULL,
  link TEXT NOT NULL,
  created_at TEXT DEFAULT (datetime('now'))
);
