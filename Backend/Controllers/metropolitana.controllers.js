import{TablaMetropolitana} from "../Models/metropolitana.js";

export const test4 = async () => {
    console.log("Hola desde el controlador de metropolitana")
    try {
        await TablaMetropolitana.create([
            {
                Alumno: "Luis",
                Calificacion: 7,
                Materia: "Historia"
            },
            {
                Alumno: "Ana",
                Calificacion: 10,  
                Materia: "Geografia"
            },
            {
                Alumno: "Miguel",
                Calificacion: 6,
                Materia: "Ingles"
            },
            {
                Alumno: "Sofia",
                Calificacion: 9,
                Materia: "Arte"
            }
        ]);
        console.log("Alumno creado")
    } catch (error) {
        console.log("Error al crear el alumno", error)
    }
};