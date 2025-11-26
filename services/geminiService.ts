

// FIX: Removed import and usage of internal type 'Schema'. The responseSchema object is correctly inferred.
import { GoogleGenAI, Type } from "@google/genai";
import { ReportTemplate, Modality } from "../types";

const createClient = () => {
    // CRITICAL: We use the API key from the environment.
    // The application assumes process.env.API_KEY is available.
    if (!process.env.API_KEY) {
        console.error("API_KEY is missing from process.env");
        throw new Error("API Key is missing. Please set REACT_APP_API_KEY or similar.");
    }
    return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

// Function to generate a new template based on user description
export const generateTemplate = async (description: string, modality: Modality): Promise<ReportTemplate | null> => {
    const ai = createClient();
    
    // Schema definition for the template structure
    const reportTemplateSchema = {
        type: Type.OBJECT,
        properties: {
            id: { type: Type.STRING },
            name: { type: Type.STRING },
            modality: { type: Type.STRING, enum: [Modality.TC, Modality.RM, Modality.RX, Modality.US] },
            techniqueText: { type: Type.STRING },
            sections: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        id: { type: Type.STRING },
                        title: { type: Type.STRING },
                        options: {
                            type: Type.ARRAY,
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    id: { type: Type.STRING },
                                    label: { type: Type.STRING, description: "Short label for the button (e.g. 'Normal', 'Cyst')" },
                                    text: { type: Type.STRING, description: "The full medical text to add to the report." },
                                    default: { type: Type.BOOLEAN },
                                    exclusiveGroupId: { type: Type.STRING, description: "Use same ID for options that cannot coexist." }
                                },
                                required: ["id", "label", "text"]
                            }
                        }
                    },
                    required: ["id", "title", "options"]
                }
            }
        },
        required: ["id", "name", "modality", "techniqueText", "sections"]
    };

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Create a comprehensive radiology report template for: ${description}. Modality: ${modality}.
            The output must be in Portuguese (pt-BR). Ensure medical accuracy.
            Include a 'Normal' option for each section that is selected by default.
            Do NOT use Markdown formatting (no asterisks like **text**) in any text fields.`,
            config: {
                responseMimeType: "application/json",
                responseSchema: reportTemplateSchema
            }
        });

        const text = response.text;
        if (!text) return null;
        
        return JSON.parse(text) as ReportTemplate;
    } catch (error) {
        console.error("Error generating template:", error);
        return null;
    }
};

// Function to improve/polish the conclusion or findings
export const polishReportText = async (currentText: string, instruction: string): Promise<string> => {
    const ai = createClient();
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Input Text: "${currentText}"`,
            config: {
                systemInstruction: `You are an expert radiologist assistant. Your task is to: ${instruction}. 
                Output only the refined text in Portuguese (pt-BR). Do not add conversational filler.
                Maintain standard medical terminology.
                IMPORTANT: Do NOT use Markdown formatting (e.g., **bold**, *italic*). Do NOT use asterisks. Return PLAIN TEXT only.
                Preserve the original structure (line breaks, spacing) unless asked to summarize.`
            }
        });
        return response.text || currentText;
    } catch (error) {
        console.error("Error polishing text:", error);
        return currentText;
    }
};