import express, {type NextFunction, type Request, type Response} from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import { pinoHttp } from 'pino-http';
import logger from "./logger.ts";
import {z, ZodError} from "zod";
import productsRoutes from "./modules/products/products.routes.ts";
import userRoutes from "./modules/users/user.routes.ts";
import authRoutes from "./modules/auth/auth.routes.ts";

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

app.use('/api/auth', authRoutes);
app.use('/api/products', productsRoutes);
app.use('/api/users', userRoutes);

app.get('/', (req, res) => {
    res.send('index');
})


//error
app.use((err: unknown, req: Request, res: Response, _next: NextFunction)=>{
    if(err instanceof ZodError){
        return res.status(400).json({
            message: "Datos invalidos",
            errors: z.flattenError(err).fieldErrors,
        });
    }
    req.log.error(err);
    res.status(500).json({message: "Error  interno del servidor"});
})

export default app;