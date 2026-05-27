import mongoose from "mongoose";
const PapeleriaSchema = new mongoose.Schema({
    Producto: String,
    Precio: String,
    Stock: Number
});
export const TablaPapeleria = mongoose.model("Papeleria", PapeleriaSchema);