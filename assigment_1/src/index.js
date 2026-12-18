import express from "express";
import path from 'path'

const app = express()
const static_pages_url = path.join(import.meta.dirname, "..", "public")
app.use(express.static(static_pages_url, {extensions: ['html']}))
app.use(express.json())

app.post("/calculate-bmi", (req, res) => {
    const weight = Number(req.body.weight)
    const height = Number(req.body.height)
    if (!Number.isFinite(weight) || weight < 0) {
        return res.status(400).json({"error": 'Weight should be possitive number'});
    } 
    if (!Number.isFinite(height) || height < 0) {
        return res.status(400).json({"error": 'Height should be possitive number'});
    }
    const bmi = weight / ((height / 100) ** 2)
    if (bmi < 18.5) {
        return res.status(200).json({"category": "Underweight", "bmi": Number(bmi.toFixed(1))})
    } else if (bmi < 24.9) {
        return res.status(200).json({"category": "Normal weight", "bmi": Number(bmi.toFixed(1))})
    } else if (bmi < 29.9) {
        return res.status(200).json({"category": "Overweight", "bmi": Number(bmi.toFixed(1))})
    } else {
        return res.status(200).json({"category": "Obese", "bmi": Number(bmi.toFixed(1))})
    }
})

app.use((req, res) => {
    res.status(404).sendFile("page_not_found.html", {root: static_pages_url})
})

app.listen(3000)