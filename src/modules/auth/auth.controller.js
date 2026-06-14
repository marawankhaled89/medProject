import { sign } from "crypto";
import { signUp, login } from "./auth.service.js";
import { Router } from "express";
import { auth } from "../../common/middleware/auth.js";
export const router = Router();


router.post('/signup', async (req, res) => {
    let user =await signUp(req.body);
    res.send(user);
});
router.post('/login', async (req, res) => {
    let user =await login(req.body);    
    res.send(user);
});


export default router;