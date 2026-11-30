CREATE TABLE IF NOT EXISTS visitors (
  ip_hash TEXT PRIMARY KEY,
  cid_hash TEXT,
  net_hash TEXT,
  first_seen INTEGER NOT NULL,
  country TEXT
);

CREATE INDEX IF NOT EXISTS visitors_cid ON visitors (cid_hash);

CREATE INDEX IF NOT EXISTS visitors_net ON visitors (net_hash, first_seen);

CREATE TABLE IF NOT EXISTS stats (
  k TEXT PRIMARY KEY,
  v INTEGER NOT NULL
);

INSERT OR IGNORE INTO stats (k, v) VALUES ('base', 185), ('unique', 0);

CREATE TRIGGER IF NOT EXISTS visitors_added AFTER INSERT ON visitors
BEGIN
  UPDATE stats SET v = v + 1 WHERE k = 'unique';
END;

CREATE TRIGGER IF NOT EXISTS visitors_removed AFTER DELETE ON visitors
BEGIN
  UPDATE stats SET v = v - 1 WHERE k = 'unique';
END;
