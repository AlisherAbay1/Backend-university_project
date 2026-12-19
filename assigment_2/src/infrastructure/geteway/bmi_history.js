import { readFile, writeFile } from "node:fs/promises"

export default class BmiHistoryGateway {
    constructor(path) {
        this.path = path
    }

    async add(record) {
        const records = await this.get_all()
        records.push(record)
        await writeFile(this.path, JSON.stringify(records, null, 2))
    }

    async get_all() {
        try {
            const data = await readFile(this.path, "utf-8")
            return JSON.parse(data)
        }
        catch (err) {
            if (err.code === "ENOENT") {
                return []
            }
            throw err
        }
    }
}