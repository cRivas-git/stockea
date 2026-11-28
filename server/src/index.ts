import 'dotenv/config';
import app from "./app.ts";


const port = process.env.PORT ?? 3000;

app.listen(port, () => {
    console.log(`Server started on port http://localhost:${port}`);
})