import { Pool } from "pg"; // to manage multiple connections to the database
import { env } from "./env.js";
import { logger } from "./logger.js";

export const pool = new Pool({
    connectionString: env.DATABASE_URL,
    connectionTimeoutMillis: 2000,
});

pool.on("error", (err: Error) => {
    logger.warn(`PostgreSQL pool error: ${err.message}`);
})

export async function checkDatabaseConnection(): Promise<boolean> {
    try{
        await pool.query("SELECT 1");
        return true;
    } catch(err){
        const message = err instanceof Error ? err.message : "Unknown error";
        logger.error(`Database health check failed: ${message}`);
        return false;
    }
}

export async function ensureUsersTable() {
    await pool.query(`
        CREATE TABLE IF NOT EXISTS users (
        user_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        name VARCHAR(120) NOT NULL,
        email VARCHAR(255) NOT NULL UNIQUE,
        password_hash VARCHAR(255),
        is_active BOOLEAN NOT NULL DEFAULT true,
        created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
        );
    `);
}