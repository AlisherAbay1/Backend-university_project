export function calculate_bmi(weight, height) {
    return weight / ((height / 100) ** 2)
}

export function get_bmi_category(bmi) {
    if (bmi < 18.5) {
        return "Underweight"
    } else if (bmi < 25) {
        return "Normal weight"
    } else if (bmi < 30) {
        return "Overweight"
    } else {
        return "Obese"
    }
}