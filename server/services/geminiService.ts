import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config();

export const generateStudyNotes = async (transcript: string): Promise<string> => {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
        console.error("GeminiService: API Key is missing/undefined");
        throw new Error("Gemini API Key is missing. Please check your .env file.");
    }

    // Initialize client inside function to ensure env vars are loaded
    const genAI = new GoogleGenerativeAI(apiKey);
    // Reverting to stable model version
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const prompt = `
    You are an expert study assistant. I will provide you with a transcript of a YouTube video.
    Your task is to generate a comprehensive study guide based on the content.
    The output should be in strict Markdown format.

    IMPORTANT FORMATTING RULES:
    - Use double newlines between paragraphs.
    - Use proper H1 (#), H2 (##), and H3 (###) headers.
    - Ensure code blocks are properly fenced.
    - Add a horizontal rule (---) between major sections.

    Structure the response as follows:
    #Video Summary
    [A concise summary of the video]

    ---

    #Key Concepts & Study Notes
    [Detailed notes with bullet points, headers, and bold text for importance]

    ---

    #Code Snippets (if applicable)
    [Extract any code examples mentioned or implied in the video and format them in code blocks]

    ---

    #Additional Resources (if applicable)
    [Any additional resources or links that you think would be helpful]

    Here is the transcript:
    ${transcript}
  `;

    try {
        const result = await model.generateContent(prompt);
        const response = await result.response;
        return response.text();
    } catch (error: any) {
        console.error('Error generating content with Gemini:', error);
        throw new Error(`Gemini API Error: ${error.message}`);
    }
};
