import mongoose from "mongoose";

const EsquemaMetropolitana =  mongoose.Schema({
    Alumno:String,
    Calificacion:Number,
    Materia:String
});
export const TablaMetropolitana = mongoose.model("Metropolitana", EsquemaMetropolitana);