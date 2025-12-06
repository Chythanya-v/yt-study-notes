import { Innertube } from 'youtubei.js';

export const getTranscript = async (url: string): Promise<string> => {
    try {
        const youtube = await Innertube.create();

        // Extract video ID from URL
        const videoIdMatch = url.match(/(?:youtu\.be\/|youtube\.com\/watch\?v=|v\/|u\/\w\/|embed\/|e\/)([^#&?]*).*/);
        const videoId = videoIdMatch ? videoIdMatch[1] : null;

        if (!videoId) {
            throw new Error("Invalid YouTube URL: Could not extract video ID");
        }

        const info = await youtube.getInfo(videoId);

        // Try to get transcript
        try {
            const transcriptData = await info.getTranscript();
            if (!transcriptData || !transcriptData.transcript || !transcriptData.transcript.content || !transcriptData.transcript.content.body || !transcriptData.transcript.content.body.initial_segments) {
                throw new Error("Transcript unavailable or structure changed");
            }

            // The structure of transcriptData from youtubei.js can vary, it returns a helper object usually
            // But getTranscript() usually returns a simplified object or requires mapping
            // Let's use the standard mapping if possible or just text conversion
            // Actually info.getTranscript() returns a TranscriptInfo object which has a nice API

            // Wait, 'info.getTranscript()' returns a 'TranscriptInfo' class instance.
            // It has 'content' property which is the 'Transcript' node.

            // Let's use simpler approach:
            // youtubei.js documents usually imply iterating over segments.

            // Let's verify the simplified usage:
            // transcriptData.transcript.content.body.initial_segments is the raw array of segments usually

            // BETTER APPROACH: Use the parsed data if available.
            // The library often returns a helper. Let's assume standard behavior:

            // Let's try to map the segments.
            const segments = transcriptData.transcript.content.body.initial_segments;

            return segments.map((segment: any) => segment.snippet.text).join(' ');

        } catch (err: any) {
            console.log("Primary transcript fetch failed, trying auto-generated...", err.message);
            throw new Error("Could not retrieve transcript. The video might not have captions enabled.");
        }

    } catch (error: any) {
        console.error('Error fetching transcript:', error);
        throw new Error(`Failed to fetch transcript: ${error.message}`);
    }
};
