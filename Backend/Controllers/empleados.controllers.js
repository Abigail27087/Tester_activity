import {TablaEmpleados} from "../Models/empleados.models.js";
export const test2= async ()=>{
    console.log("Hola desde el controlador de empleados")
    try {
        await TablaEmpleados.create({
            NoEmpleado: 1,
            Nombre: "Juan",
            Apellido0="Perez",
            Sueldo: 5000
        },

        {
            NoEmpleado:2,
            Nombre: "Maria",
            Apellido: "Gomez",
            Sueldo: 6000
        }
        {            NoEmpleado:3,
            Nombre: "Carlos",
            Apellido: "Lopez",
            Sueldo: 7000
        });
        
        console.log("Empleado creado")
    } catch (error) {        
        console.log("Error al crear el empleado", error)
    }
};