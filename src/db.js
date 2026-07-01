// db.js
import { Dexie } from "dexie"

const db = new Dexie("notesDB")
db.version(1).stores({
  notes: "++id, title", // Primary key and indexed props
})

export default db;
