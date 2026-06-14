import mongoose from "mongoose";
import { UserModel } from "../../database/index.js";
import { generateToken } from "../../common/security/security.js";


export const signUp = async (body) => {
    const { email, password } = body;
    let exitingUser = await UserModel.findOne({ email });
    if (exitingUser) {
        throw new Error("User already exists");
    }
    const newUser =await UserModel.insertOne({ email, password });
    return newUser;
}
export const login = async (body) => { 
    const { email, password } = body;
    let exitingUser = await UserModel.findOne({ email });
    if (!exitingUser) {
        throw new Error("User not found");
    }   
    if (exitingUser.password !== password) {
        throw new Error("Invalid password");
    }
    let token = generateToken(exitingUser);
    return { user: exitingUser, token };
 }