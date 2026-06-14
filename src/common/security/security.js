import jwt from "jsonwebtoken";
import { env } from "../../../config/env.service.js";

export const generateToken = (user) => {
    return jwt.sign({ id: user._id, email: user.email }, env.jwtSecret, { expiresIn: "1h" });
};

export const verifyToken = (token) => {
    try {
        return jwt.verify(token, env.jwtSecret);
    } catch (error) {
        throw new Error("Invalid token");
    }   }
