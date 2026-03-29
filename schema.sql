-- Uzak veritabanınızda bu sorguyu çalıştırarak tabloyu oluşturun:

CREATE TABLE leads (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
