import {TablaPapeleria} from "../Models/papeleria.js";

export const test3 = async () => {
    console.log("Hola desde el controlador de papeleria")
    try {
        await TablaPapeleria.create({
            Producto: "Cuaderno",
            Precio: 20,
            Stock: 100
        },
        {
            Producto: "Lapiz",
            Precio: 5,
            Stock: 200
        },
        {   Producto: "Borrador",
            Precio: 3,
            Stock: 150
        });
        console.log("Producto creado")
    } catch (error) {
        console.log("Error al crear el producto", error)
    }
};