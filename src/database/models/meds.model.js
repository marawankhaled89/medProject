import mongoose from "mongoose";


export const MedsSchema = mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    dose : {
        type: Number,
        required: true
    },
    time: {
        type: String,
        required: true
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User", 
        required: true
    }
});   
     
export const MedsModel = mongoose.model("Meds", MedsSchema);