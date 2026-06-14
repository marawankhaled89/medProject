import jwt from "jsonwebtoken";
import { env } from "../../../config/env.service.js";
import { verifyToken } from "../security/security.js";  


export const auth = (req, res, next) => {
    const {authorization} = req.headers;
    if (!authorization) {
        return res.status(401).send({ message: "Unauthorized" });
    }
    const token = authorization.split(" ")[1];
    try {
        const decoded = verifyToken(token);
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(401).send({ message: "Unauthorized" });
    }           }