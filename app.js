import mongoose from "mongoose";
import express from "express";
import cors from "corz";
import dotenv from "dotenv";
import { test } from "./backend/controlers/alumnos.controller.js";

dotenv.config()
mongoose.connect(process.env.url_bd_utm)
.then(() => console.log("Conectado a la base de datos"))
.catch(() => console.log("No pudo conectarse a la base de datos"))

const app = express()
app.use(cors())


app.listen(80, () => console.log("El servidor está funcionando"))

test()


























el servidor no funciona