import pg from "pg"
import { env } from "./env.js"
import { error } from "node:console"


export const pool = new pg.Pool({
    connectionString:env.DATABASE_URL
})

pool.on("error", (err) => {
    console.log("Database Connection Error", err.message)
})


export const checkDatabase = async (): Promise<void> => {
    await pool.query("SELECT 1")
}
