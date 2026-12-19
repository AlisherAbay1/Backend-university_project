import { static_pages_path } from "../index.js"

export function error_handler(err, req, res, next) {
    console.error(err)

    res.status(500).json({ error: "Internal server error" })
}

export function page_not_found_handler(req, res) {
    res.status(404).sendFile("page_not_found.html", {root: static_pages_path})
}