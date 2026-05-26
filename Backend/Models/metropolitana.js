import mongoose from "mongoose";

const EsquemaMetropolitana = new mongoose.Schema({
    Alumno:String,
    Calificacion:Number,
    Materia:String
});
export const TablaMetropolitana = mongoose.model("Metropolitana", EsquemaMetropolitana);