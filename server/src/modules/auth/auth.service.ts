import 'dotenv/config';
import {getUserById, getUserByUsername} from "../users/users.repository.ts";
import argon2 from "argon2";
import jwt from "jsonwebtoken";
import type {User} from "../../db/schema.ts";


export const login = async (username: string, password: string) => {

    const user = await getUserByUsername(username);
    const valid = user && await argon2.verify(user.passwordHash, password);

    if(!valid) return null;

    return { accessToken: createAccessToken(user), refreshToken: createRefreshToken(user) };

}

export const createAccessToken = (user: User ) => {
    return jwt.sign({ id: user.id, role: user.role }, process.env.ACCESS_SECRET!, { expiresIn: '15m' });
}

export const createRefreshToken = (user: User ) => {
    return jwt.sign({ id: user.id }, process.env.REFRESH_SECRET!, { expiresIn: '7d' })
}

export const refresh = async (refreshToken: string) => {

    try{
        const payload = jwt.verify(refreshToken, process.env.REFRESH_SECRET!) as { id: string }
        const user = await getUserById(payload.id);
        if(!user)  return null;
        return createAccessToken(user);
    }catch{
        return null;
    }

}