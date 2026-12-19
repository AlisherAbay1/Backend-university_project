import express from "express";
import path from 'path'
import api_v1_router from "./presentation/routers/index.js"
import { error_handler, page_not_found_handler } from "./presentation/middlewares.js"

const app = express()
export const static_pages_path = path.join(import.meta.dirname, "..", "public")

app.use(express.static(static_pages_path, {extensions: ['html']}))
app.use(express.json())

app.use("/api/v1", api_v1_router)

app.use(page_not_found_handler)
app.use(error_handler)

app.listen(3000)