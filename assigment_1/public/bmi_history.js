const history_container = document.getElementById("history_container")
const history_table = document.getElementById("history-table")
const history_body = document.getElementById("history-body")
const empty_el = document.getElementById("empty")
const error_el = document.getElementById("error")

const CATEGORY_COLORS = {
    "Underweight": "text-info",
    "Normal weight": "text-success",
    "Overweight": "text-warning",
    "Obese": "text-danger",
}

function show_error(message) {
    history_table.classList.add("d-none")
    empty_el.classList.add("d-none")
    error_el.classList.remove("d-none")
    error_el.textContent = message
    history_container.classList.replace("border-success", "border-danger")
}

function create_cell(text, class_name) {
    const cell = document.createElement("td")
    cell.textContent = text
    if (class_name) {
        cell.classList.add(class_name)
    }
    return cell
}

function show_history(records) {
    if (records.length === 0) {
        empty_el.classList.remove("d-none")
        return
    }

    for (const record of [...records].reverse()) {
        const row = document.createElement("tr")
        row.append(
            create_cell(new Date(record.date).toLocaleString()),
            create_cell(record.weight),
            create_cell(record.height),
            create_cell(record.bmi),
            create_cell(record.category, CATEGORY_COLORS[record.category]),
        )
        history_body.append(row)
    }
    history_table.classList.remove("d-none")
}

async function load_history() {
    try {
        const response = await fetch("/api/v1/bmi-history")
        const data = await response.json()

        if (!response.ok) {
            show_error(data.error ?? "Something went wrong")
            return
        }

        show_history(data)
    } catch {
        show_error("Server is not responding")
    }
}

load_history()