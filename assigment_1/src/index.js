import express from "express";
import path from 'path'

const app = express()
const static_pages_url = path.join(import.meta.dirname, "..", "public")

app.use(express.static(static_pages_url, {extensions: ['html']}))
app.listen(3000)