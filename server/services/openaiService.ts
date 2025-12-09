import OpenAI from "openai";
import dotenv from "dotenv";



export const generateStudyNotesOpenAI = async (transcript: string): Promise<string> => {
    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
        console.error("OpenAIService: API Key is missing/undefined");
        throw new Error("OpenAI API Key is missing. Please check your .env file.");
    }

    const openai = new OpenAI({ apiKey });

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
        const completion = await openai.chat.completions.create({
            model: "gpt-5-mini",
            messages: [
                { role: "system", content: "You are an expert study assistant." },
                { role: "user", content: prompt }
            ],
            temperature: 0.7,
            max_tokens: 2048
        });
        if (completion?.choices?.length && completion.choices[0]?.message?.content) {
            return completion.choices[0].message.content;
        }
        return "";
    } catch (error: any) {
        console.error('Error generating content with OpenAI:', error);
        throw new Error(`OpenAI API Error: ${error.message}`);
    }
};
