import "dotenv/config" 
import { Pool } from "pg";

export const pool = new Pool({
  host: process.env.POSTGRES_IP,
  port: Number(process.env.POSTGRES_PORT),
  database: process.env.POSTGRES_DB,
  user: process.env.POSTGRES_USERNAME,
  password: process.env.POSTGRES_PASSWORD
});

export async function checkDatabaseConnection(): Promise<void> {
  await pool.query("SELECT 1");
}

export async function doesUsernameAlreadyExist(username: string): Promise<boolean> {
  const result = await pool.query<{ exists: boolean }>(
    "SELECT EXISTS (SELECT 1 FROM users WHERE username = $1) AS exists",
    [username]
  );

  return result.rows[0].exists;
}

export async function doesEmailAlreadyExist(email: string): Promise<boolean> {
  const result = await pool.query<{ exists: boolean }>(
    "SELECT EXISTS (SELECT 1 FROM users WHERE email = $1) AS exists",
    [email]
  );

  return result.rows[0].exists;
}

export async function addNewUser(username: string, email: string, password_hash: string): Promise<string> {
  const query = `
    INSERT INTO users (username, email, password_hash)
    VALUES ($1, $2, $3)
    RETURNING id
  `;

  const result = await pool.query(query, [username, email, password_hash]);
  
  return result.rows[0].id;
}

