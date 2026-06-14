import { Model } from "mongoose";
import e from "express";
import { MedsModel } from "../../database/models/meds.model.js";

export const getAllMeds = async (userId) => { 


        const meds = await MedsModel.find({ userId });
        return meds;

    if (!meds) {
        return {message: "No meds found for the user"};
    } 
}

export const createMed = async (body, userId) => {
    try {
        const { name, dose, time } = body;  
        const newMed = await MedsModel.create({ name, dose, time, userId });
        return newMed;
    } catch (error) {
        throw new Error("Error creating med: " + error.message);
    }
}

export const updateMed = async (id, body, userId) => {
    try {
            const { name, dose, time } = body;
  const updatedMed = await MedsModel.findOneAndUpdate(
            { name, userId }, // find condition
            { dose, time },   // update data
            { new: true }     // return updated document
        );        return updatedMed;
    } catch (error) {
        throw new Error("Error updating med: " + error.message);
    }
}

export const deleteMed = async (body,userId) => {
    try {
        const deletedMed = await MedsModel.findOneAndDelete({ name: body.namez, userId }, { $set: { deleted: true } }, { new: true });
        return deletedMed;
    } catch (error) {
        throw new Error("Error deleting med: " + error.message);
    }
}