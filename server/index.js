import "dotenv/config";
import cors from "cors";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";
import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { z } from "zod";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 8787);
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || "http://127.0.0.1:5173";
const PORTFOLIO_PATH = path.join(__dirname, "data", "portfolio.json");
const MESSAGES_PATH = path.join(__dirname, "data", "messages.json");
const CLIENT_DIST_PATH = path.resolve(__dirname, "..", "client", "dist");

const app = express();

app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" }
  })
);
app.use(morgan("tiny"));
app.use(express.json({ limit: "256kb" }));
app.use(
  cors({
    origin: [CLIENT_ORIGIN, "http://127.0.0.1:5173", "http://localhost:5173"],
    methods: ["GET", "POST"]
  })
);
app.use(
  "/api",
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 200,
    standardHeaders: true,
    legacyHeaders: false
  })
);

const contactSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(140),
  message: z.string().trim().min(10).max(1500)
});

async function readJson(filePath, fallback = []) {
  try {
    const raw = await fs.readFile(filePath, "utf8");
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

async function writeJson(filePath, data) {
  await fs.writeFile(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
}

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, service: "wania-space-api" });
});

app.get("/api/portfolio", async (_req, res) => {
  const portfolio = await readJson(PORTFOLIO_PATH, null);

  if (!portfolio) {
    return res.status(500).json({ ok: false, error: "Portfolio data is missing." });
  }

  return res.json(portfolio);
});

app.post("/api/contact", async (req, res) => {
  const parsed = contactSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({ ok: false, error: "Please provide valid name, email, and message." });
  }

  const messages = await readJson(MESSAGES_PATH, []);

  const newMessage = {
    id: Date.now(),
    ...parsed.data,
    createdAt: new Date().toISOString()
  };

  messages.push(newMessage);
  await writeJson(MESSAGES_PATH, messages);

  return res.status(201).json({ ok: true, message: "Thanks. Your message has been received." });
});

app.get("/api/messages", async (_req, res) => {
  const messages = await readJson(MESSAGES_PATH, []);
  return res.json({ count: messages.length, messages });
});

async function start() {
  try {
    await fs.access(PORTFOLIO_PATH);
  } catch {
    await writeJson(PORTFOLIO_PATH, {});
  }

  try {
    await fs.access(MESSAGES_PATH);
  } catch {
    await writeJson(MESSAGES_PATH, []);
  }

  try {
    await fs.access(CLIENT_DIST_PATH);
    app.use(express.static(CLIENT_DIST_PATH));
    app.get(/^(?!\/api\/).*/, (_req, res) => {
      res.sendFile(path.join(CLIENT_DIST_PATH, "index.html"));
    });
  } catch {
    app.get("/", (_req, res) => {
      res.type("text/plain").send("Wania Space API is running. Build client to serve frontend from this server.");
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Wania Space API running at http://127.0.0.1:${PORT}`);
  });
}

start();
