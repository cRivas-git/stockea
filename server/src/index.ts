import 'dotenv/config';
import app from "./app.ts";
import { drizzle } from 'drizzle-orm/node-postgres';


const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
    throw new Error('Falta DATABASE_URL en el .env');
}
const db = drizzle(databaseUrl);

const port = process.env.PORT ?? 3000;

app.listen(port, () => {
    console.log(`Server started on port http://localhost:${port}`);
})