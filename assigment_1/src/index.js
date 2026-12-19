import express from "express";
import path from 'path'
import bmi_router from "./routers/bmi.js"

const app = express()
const static_pages_path = path.join(import.meta.dirname, "..", "public")

app.use(express.static(static_pages_path, {extensions: ['html']}))
app.use(express.json())


app.use(bmi_router)

app.use((req, res) => {
    res.status(404).sendFile("page_not_found.html", {root: static_pages_path})
})

app.listen(3000)