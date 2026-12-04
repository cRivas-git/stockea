import  type {Request, Response} from 'express';
import {loginSchema} from "./auth.schema.ts";
import * as AuthService from "./auth.service.ts";
import type { CookieOptions} from "express";

const ACCESS_COOKIE_OPTIONS: CookieOptions = {
    httpOnly: true,
    sameSite: 'strict',
    maxAge: 15 * 60 * 1000
}

const REFRESH_COOKIE_OPTIONS: CookieOptions = {
    httpOnly: true,
    sameSite: 'strict',
    path: '/api/auth',
    maxAge: 7 * 24 * 60 * 60 * 1000
}

export const login = async (req: Request, res: Response) =>{

    const { username, password } = loginSchema.parse(req.body);

    const tokens =  await AuthService.login(username, password);

    if(!tokens){
        return res.status(401).json({ message: 'Credenciales inválidas'})
    }

    const { accessToken, refreshToken }  = tokens;


    res.cookie('accessToken', accessToken, ACCESS_COOKIE_OPTIONS)
        .cookie('refreshToken', refreshToken, REFRESH_COOKIE_OPTIONS)
        .json({ message: 'Login exitoso'});

}

export const logout = async (req: Request, res: Response) =>{
    res.clearCookie('accessToken', {...ACCESS_COOKIE_OPTIONS, maxAge: undefined})
        .clearCookie('refreshToken', {...REFRESH_COOKIE_OPTIONS, maxAge: undefined})
        .json({ message: 'Logout exitoso'});
}


export const refresh = async (req: Request, res: Response) =>{

    const refreshToken = req.cookies.refreshToken;
    if(!refreshToken){
        return res.status(401).json({ message: 'No autenticado'})
    }

    const accessToken = await AuthService.refresh(refreshToken);
    if(!accessToken){
        return res.status(401).json({ message: 'Sesión inválida'})
    }

    res.cookie('accessToken', accessToken, ACCESS_COOKIE_OPTIONS)
        .json({ message: 'Token renovado'});


}
