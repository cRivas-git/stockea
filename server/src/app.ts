import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import { pinoHttp } from 'pino-http';
import logger from "./logger.ts";

const app = express();




//global middlewares
app.use(express.json());
app.use(cookieParser());
app.use(cors({origin: process.env.CLIENT_URL, credentials: true}));
app.use(
    pinoHttp({
        logger,
        quietReqLogger: true,
        customSuccessMessage: (req, res, responseTime) =>
            `${req.method} ${req.url} ${res.statusCode} - ${responseTime}ms`,
        customErrorMessage: (req, res, err) =>
            `${req.method} ${req.url} ${res.statusCode} - ${err.message}`,
        customLogLevel: (_req, res, err) =>
            err || res.statusCode >= 500 ? "error" : res.statusCode >= 400 ? "warn" : "info",
    })
);


//routes
app.get('/', (req, res) => {
    res.send('index');
})


export default app;