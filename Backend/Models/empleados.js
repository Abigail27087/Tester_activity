import { Schema, model } from "mongoose";
 const EsquemaEmpleado = new Schema({
    NoEmpleado: Number,
    Nombre: String,
    Apellido: String,
    Sueldo: Number
})//Esqueleto o modelo de la tabla
export const TablaEmpleados = new model(" Tabla de Empleados", EsquemaEmpleado);