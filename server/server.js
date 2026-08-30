import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import projects from "./data/projects.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, ".env") });

const { PORT, ALLOWED_ORIGIN, DATA_FILE } = process.env;

if (!PORT || !ALLOWED_ORIGIN || !DATA_FILE) {
    throw new Error("PORT, ALLOWED_ORIGIN and DATA_FILE must be set in .env.");
}

const app = express();
const dataFilePath = path.resolve(__dirname, DATA_FILE);

app.use(cors({ origin: ALLOWED_ORIGIN }));
app.use(express.json());

function readSubmissions() {
    if (!fs.existsSync(dataFilePath)) {
        fs.mkdirSync(path.dirname(dataFilePath), { recursive: true });
        fs.writeFileSync(dataFilePath, "[]", "utf8");
    }

    return JSON.parse(fs.readFileSync(dataFilePath, "utf8"));
}

function writeSubmissions(submissions) {
    fs.writeFileSync(dataFilePath, JSON.stringify(submissions, null, 2), "utf8");
}

function validateContact(data = {}) {
    const { name, email, message } = data;

    if (!name || !name.trim()) {
        return { field: "name", error: "Name is required." };
    }

    if (!email || !email.trim()) {
        return { field: "email", error: "Email is required." };
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.trim())) {
        return { field: "email", error: "Enter a valid email address." };
    }

    if (!message || !message.trim()) {
        return { field: "message", error: "Message is required." };
    }

    return null;
}

app.get("/", (_request, response) => {
    response.status(200).json({ status: "ok" });
});

app.get("/api/projects", (_request, response) => {
    response.status(200).json(projects);
});

app.get("/api/projects/:id", (request, response) => {
    const project = projects.find((item) => item.id === request.params.id);

    if (!project) {
        return response.status(404).json({ error: "Project not found" });
    }

    return response.status(200).json(project);
});

app.post("/api/contact", (request, response) => {
    const validationError = validateContact(request.body);

    if (validationError) {
        return response.status(400).json(validationError);
    }

    const submissions = readSubmissions();
    const submission = {
        id: Date.now().toString(),
        name: request.body.name.trim(),
        email: request.body.email.trim(),
        message: request.body.message.trim(),
        submittedAt: new Date().toISOString()
    };

    submissions.push(submission);
    writeSubmissions(submissions);

    return response.status(201).json({
        message: "Message submitted successfully.",
        submission
    });
});

app.get("/api/contact", (_request, response) => {
    response.status(200).json(readSubmissions());
});

app.use((request, response) => {
    response.status(404).json({ error: "Route not found" });
});

app.use((error, request, response, next) => {
    console.error(`${request.method} ${request.originalUrl}: ${error.message}`);

    if (response.headersSent) {
        return next(error);
    }

    if (error instanceof SyntaxError && error.status === 400 && "body" in error) {
        return response.status(400).json({ error: "Request body contains invalid JSON." });
    }

    return response.status(error.status || 500).json({
        error: error.status && error.status < 500 ? error.message : "Internal server error"
    });
});

app.listen(PORT, (error) => {
    if (error) {
        console.error(`Server could not start: ${error.message}`);
        process.exit(1);
    }

    console.log(`API server is running on http://localhost:${PORT}`);
});
