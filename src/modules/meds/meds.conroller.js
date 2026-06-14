import { Router } from "express";   
import { get } from "mongoose";
import { auth } from "../../common/middleware/auth.js";
import { createMed, deleteMed, getAllMeds, updateMed } from "./meds.service.js";
const router = Router();


router.get('/getallmeds',auth , async (req, res) => {
    const meds = await getAllMeds(req.user.id);
    res.json(meds);
})
router.post('/addmed', auth, async (req, res) => {
   const newMed = await createMed(req.body, req.user.id);
    res.json(newMed);
})

router.patch('/updatemed', auth, async (req, res) => {
   const updatedMed = await updateMed(req.body.id, req.body, req.user.id);   
    res.json(updatedMed);
})

router.delete('/deletemed', auth, async (req, res) => {
    const deletedMed = await deleteMed(req.body, req.user.id);
    res.json(deletedMed);
})   









export default router;