import { db } from "../../db/index.ts"
import {type NewUser, usersTable} from "../../db/schema.ts";
import {and, eq, isNull} from "drizzle-orm";

export const getUsers = async() =>{

    return await db.select().from(usersTable).where(isNull(usersTable.deletedAt))

}

export const getUserById = async(id:string)=>{

    const [user] = await db.select()
        .from(usersTable)
        .where(eq(usersTable.id, id))

    return user;

}

export const getUserByUsername = async (username:string)=>{

    const [user] = await db.select()
        .from(usersTable)
        .where(
            and(
                eq(usersTable.username, username),
                isNull(usersTable.deletedAt)
            )
        );
    return user;
}

export const createUser = async (data: NewUser) =>{

    const [user] = await db.insert(usersTable)
        .values(data)
        .returning();

    return user;

}

export const updateUser = async (id: string, data: Partial<NewUser>) =>{
    const [user] = await db.update(usersTable)
        .set(data)
        .where(eq(usersTable.id, id))
        .returning();

    return user;
}

export const deleteUser = async (id: string) =>{
    const [user] = await db.update(usersTable)
        .set({deletedAt: new Date()})
        .where(eq(usersTable.id, id))
        .returning();

    return user;
}

export const restoreUser = async (id: string) =>{
    const [user] = await db.update(usersTable)
        .set({deletedAt: null})
        .where(eq(usersTable.id, id))
        .returning();

    return user;

}