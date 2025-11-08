-- SQL schema for Postgres

CREATE TABLE IF NOT EXISTS admins (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  name VARCHAR(255),
  role VARCHAR(50) DEFAULT 'admin',
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now()
);

CREATE TABLE IF NOT EXISTS wallets (
  id SERIAL PRIMARY KEY,
  provider VARCHAR(100) NOT NULL,
  display_name VARCHAR(255) NOT NULL,
  account_number VARCHAR(255),
  qr_image_url TEXT,
  status VARCHAR(50) DEFAULT 'active',
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now()
);

CREATE TABLE IF NOT EXISTS payments (
  id SERIAL PRIMARY KEY,
  user_email VARCHAR(255) NOT NULL,
  wallet_id INTEGER REFERENCES wallets(id) ON DELETE SET NULL,
  bank_account VARCHAR(255),
  transaction_id VARCHAR(255),
  amount_min INTEGER,
  amount_max INTEGER,
  amount_actual NUMERIC,
  currency VARCHAR(10) DEFAULT 'MMK',
  note TEXT,
  proof_image_url TEXT,
  status VARCHAR(50) DEFAULT 'pending',
  admin_id INTEGER REFERENCES admins(id),
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now()
);
