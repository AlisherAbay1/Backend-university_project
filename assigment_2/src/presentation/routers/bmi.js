import { Router } from "express"
import { calculate_bmi, get_bmi_category } from "../../domain/bmi.js"
import BmiHistoryGateway from "../../infrastructure/geteway/bmi_history.js"
import path from 'path'

const router = Router()
const bmi_history_path = path.join(import.meta.dirname, "..", "..", "..", "data", "history.json")
const bmi_history_geteway = new BmiHistoryGateway(bmi_history_path)

router.post("/calculate-bmi", async (req, res) => {
    const weight = Number(req.body.weight)
    const height = Number(req.body.height)
    if (!Number.isFinite(weight) || weight <= 0) {
        return res.status(400).json({"error": 'Weight should be possitive number'});
    } 
    if (!Number.isFinite(height) || height <= 0) {
        return res.status(400).json({"error": 'Height should be possitive number'});
    }
    const bmi = calculate_bmi(weight, height)
    const response = {"category": get_bmi_category(bmi), "bmi": Number(bmi.toFixed(2))}
    const history_record = {
        "date": new Date().toISOString(),
        "weight": weight,
        "height": height,
        "category": get_bmi_category(bmi), 
        "bmi": Number(bmi.toFixed(2))
    }
    await bmi_history_geteway.add(history_record)
    return res.status(200).json(response)
})

router.get("/bmi-history", async (req, res) => {
    return res.status(200).json(await bmi_history_geteway.get_all())
})

export default router