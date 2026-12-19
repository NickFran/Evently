INSERT INTO users (email, username, password_hash)
VALUES ('example@example.com', 'exampleuser', 'examplehash')
RETURNING id, email, username, created_at, updated_at;

