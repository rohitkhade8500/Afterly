import express from "express";
import cors from "cors";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, "data");
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const PORT = process.env.PORT || 5002;
const app = express();
app.use(cors());
app.use(express.json({ limit: "256kb" }));

async function appendJson(file, entry) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const full = path.join(DATA_DIR, file);
  let list = [];
  try {
    list = JSON.parse(await fs.readFile(full, "utf8"));
  } catch {
    list = [];
  }
  list.push(entry);
  await fs.writeFile(full, JSON.stringify(list, null, 2), "utf8");
  return list.length;
}

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "afterly" });
});

app.post("/api/waitlist", async (req, res) => {
  const email = String(req.body?.email || "").trim().toLowerCase();
  if (!EMAIL_RE.test(email)) {
    return res.status(400).json({ error: "Please enter a valid email address." });
  }
  try {
    const count = await appendJson("waitlist.json", { email, createdAt: new Date().toISOString() });
    res.status(201).json({ message: "You're on the list. We'll be gentle and in touch soon.", position: count });
  } catch {
    res.status(500).json({ error: "Could not save your signup. Please try again." });
  }
});

app.post("/api/contact", async (req, res) => {
  const name = String(req.body?.name || "").trim();
  const email = String(req.body?.email || "").trim().toLowerCase();
  const message = String(req.body?.message || "").trim();
  if (!name || !EMAIL_RE.test(email) || !message) {
    return res.status(400).json({ error: "Name, a valid email, and a message are all required." });
  }
  try {
    await appendJson("contact.json", { name, email, message, createdAt: new Date().toISOString() });
    res.status(201).json({ message: "Thank you for reaching out. We'll reply within 24 hours." });
  } catch {
    res.status(500).json({ error: "Could not send your message. Please try again." });
  }
});

app.listen(PORT, () => {
  console.log(`Afterly API listening on http://localhost:${PORT}`);
});
