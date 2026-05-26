import mongoose from "mongoose";
const PapeleriaSchema = new mongoose.Schema({
    Producto: String,
    Precio: Number,
    Stock: Number
});
export const TablaPapeleria = mongoose.model("Papeleria", PapeleriaSchema);