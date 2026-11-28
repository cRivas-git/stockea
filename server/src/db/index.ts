import 'dotenv/config';
import {drizzle} from "drizzle-orm/node-postgres";

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
    throw new Error('Falta DATABASE_URL en el .env');
}
export const db = drizzle(databaseUrl);