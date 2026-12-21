CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password TEXT NOT NULL,
    role VARCHAR(50) NOT NULL DEFAULT 'user'
);

INSERT INTO users (name, email, password, role)
VALUES (
    'Admin',
    'admin@automoto.be',
    '$argon2id$v=19$m=65536,t=3,p=4$651zrrUWglAKwfgfA2DMOQ$L/6YjXZTEbpS0hvMrm3cgaCS6iTkLhmuShRbDlIJUlI',
    'admin'
)
ON CONFLICT (email) DO NOTHING;