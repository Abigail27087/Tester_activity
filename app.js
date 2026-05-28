import mongoose from "mongoose";
import express from "express";
import cors from "cors"; // decia corz
import dotenv from "dotenv";
import { test } from "./backend/controllers/alumnos.controller.js";//decia controlers

dotenv.config();
mongoose.connect(process.env.url_bd_utm)
.then(() => console.log("Conectado a la base de datos"))
.catch(() => console.log("No pudo conectarse a la base de datos"));//Le faltaba un punto y coma
const app = express();//Le faltaba un punto y coma
app.use(cors());//Le faltaba un punto y coma


app.listen(4000, () => console.log("El servidor está funcionando"));//Le faltaba un punto y coma

test();//Le faltaba un punto y coma
