import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

import { getTranscript } from "./services/youtubeService";
import { generateStudyNotes } from "./services/geminiService";
import { generateStudyNotesOpenAI } from "./services/openaiService";

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("YouTube Study Notes API is running!");
});

app.post("/api/generate", async (req, res) => {
    console.log("Received request to generate notes");
    const { url, model } = req.body;

    if (!url) {
        res.status(400).json({ error: "YouTube URL is required" });
        return;
    }

    if (!model) {
        res.status(400).json({ error: "Model selection is required" });
        return;
    }

    try {
        console.log(`Fetching transcript for URL: ${url} using model: ${model}`);
        const transcript = await getTranscript(url);
        console.log("Transcript fetched successfully, length:", transcript.length);

        let studyNotes = "";
        if (model === "gemini-2.5-flash") {
            if (!process.env.GEMINI_API_KEY) {
                console.error("GEMINI_API_KEY is missing in environment variables");
                res.status(500).json({ error: "Server misconfiguration: GEMINI_API_KEY is missing" });
                return;
            }
            console.log("Generating study notes with Gemini...");
            studyNotes = await generateStudyNotes(transcript);
        } else if (model === "gpt-5-mini") {
            if (!process.env.OPENAI_API_KEY) {
                console.error("OPENAI_API_KEY is missing in environment variables");
                res.status(500).json({ error: "Server misconfiguration: OPENAI_API_KEY is missing" });
                return;
            }
            console.log("Generating study notes with OpenAI GPT5-mini...");
            studyNotes = await generateStudyNotesOpenAI(transcript);
        } else {
            res.status(400).json({ error: `Invalid model selection, ${model}` });
            return;
        }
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