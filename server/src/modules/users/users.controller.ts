import * as userRepository from "./users.repository.ts"
import type {Request, Response} from "express";
import {createUserSchema, updateUserSchema, userIdSchema} from "./users.schema.ts";
import argon2 from "argon2";

export const getUsers = async (req: Request, res: Response) => {

    const users = await userRepository.getUsers();
    res.json(users);

}

export const getUserById = async (req: Request, res: Response) => {

    const { id } = userIdSchema.parse(req.params);

    const user = await userRepository.getUserById(id);
    if (!user) return res.status(404).json({message: 'Usuario no encontrado'})

    return user;
}

export const createUser = async (req: Request, res: Response) => {


    const {password, ...rest} = createUserSchema.parse(req.body);
    const passwordHash = await argon2.hash(password);
    const user = await userRepository.createUser({...rest, passwordHash});

    res.status(201).json(user);

}

export const updateUser = async (req: Request, res: Response) => {

    const { id } = userIdSchema.parse(req.params);
    const data = updateUserSchema.parse(req.body);

    const user = await userRepository.updateUser(id, data);

    res.status(200).json(user);

}

export const deleteUser = async (req: Request, res: Response) => {
    const { id } = userIdSchema.parse(req.params);
    const user = await userRepository.deleteUser(id);
    if(!user) return res.status(404).json({message: 'Usuario no encontrado'})
    res.status(200).json(user);
}

export const restoreUser = async (req: Request, res: Response) => {
    const { id } = userIdSchema.parse(req.params);
    const user = await userRepository.restoreUser(id);
    if(!user) return res.status(404).json({message: 'Usuario no encontrado'})
    res.status(200).json(user);
}