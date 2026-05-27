import { TablaAlumnos } from "../Models/alumnos.model.js";
export const test = async()=>{
    console.log("¡Hola!, desde el controlador de alumnos")
    {
        await TablaAlumnos.create({
            Nombre: "Panfilo",
            Calificacion: 5,
            Materia: "Matematicas"
        },

        {
            Nombre:"Diana",
            Calificacion: 5,
            Materia: "Ingles"
        });

    

        console.log("Alumno creado")
    }catch(error){
        console.log("Error al crear el alumno", error)
    }
    export const test = (() => console.log("Si se esta llamando al controlador "))
}

