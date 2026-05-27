import { schema, Model } from "mongose";

const esquemaAlumnos = new Schema({
    alumno: String,
    calificacion: String,
    materia: Number
})

export const tablaAlumnos = new model("tabla_alumnos_reprobados", esquema_Alumnos)