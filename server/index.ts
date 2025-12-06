import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

import { getTranscript } from "./services/youtubeService";
import { generateStudyNotes } from "./services/geminiService";

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("YouTube Study Notes API is running!");
});

app.post("/api/generate", async (req, res) => {
    console.log("Received request to generate notes");
    const { url } = req.body;

    if (!process.env.GEMINI_API_KEY) {
        console.error("GEMINI_API_KEY is missing in environment variables");
        res.status(500).json({ error: "Server misconfiguration: GEMINI_API_KEY is missing" });
        return;
    }

    if (!url) {
        res.status(400).json({ error: "YouTube URL is required" });
        return;
    }

    try {
        console.log(`Fetching transcript for URL: ${url}`);
        const transcript = await getTranscript(url);
        console.log("Transcript fetched successfully, length:", transcript.length);

        console.log("Generating study notes with Gemini...");
        const studyNotes = await generateStudyNotes(transcript);
        console.log("Study notes generated successfully");

        res.json({ notes: studyNotes });
    } catch (error: any) {
        console.error("Error in /api/generate:", error.message);
        res.status(500).json({ error: error.message || "An error occurred" });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});