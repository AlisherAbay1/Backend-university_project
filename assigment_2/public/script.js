const bmi_calculator_form = document.getElementById("bmi-calculator-form")
const answer_container = document.getElementById("answer_container")
const result_values = document.getElementById("result-values")
const category_el = document.getElementById("category")
const bmi_el = document.getElementById("bmi")
const error_el = document.getElementById("error")

const CATEGORY_BORDERS = {
    "Underweight": "border-info",
    "Normal weight": "border-success",
    "Overweight": "border-warning",
    "Obese": "border-danger",
}

function set_border(border_class) {
    answer_container.classList.remove("d-none", "border-info", "border-success", "border-warning", "border-danger")
    answer_container.classList.add(border_class)
}

function show_error(message) {
    result_values.classList.add("d-none")
    error_el.classList.remove("d-none")
    error_el.textContent = message
    set_border("border-danger")
}

function show_result(bmi, category) {
    error_el.classList.add("d-none")
    result_values.classList.remove("d-none")
    category_el.textContent = category
    bmi_el.textContent = bmi
    set_border(CATEGORY_BORDERS[category])
}

bmi_calculator_form.addEventListener("submit", async function send_form(event) {
    event.preventDefault()
    const weight = this.elements.weight.value
    const height = this.elements.height.value

    try {
        const response = await fetch('/api/v1/calculate-bmi', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ weight, height }),
        })

        const data = await response.json()

        if (!response.ok) {
            show_error(data.error ?? "Something went wrong")
            return
        }

        show_result(data.bmi, data.category)
    } catch {
        show_error("Server is not responding")
    }
})