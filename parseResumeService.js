import OpenAI from 'openai';
import dotenv from "dotenv";
dotenv.config();

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

// Then you can use openai.createFile(), openai.chat.completions.create(), etc.


// const openai = new OpenAIApi(configuration);

export const uploadAndParseResume = async (req, res) => {
    try {
        if (!req.file) {
            return req.file;
        }

        // 1. Upload file to OpenAI Files API
        const fileUploadResponse = await openai.files.create({
            file: req.file.buffer,
            purpose: 'assistants',
        });

        const fileId = fileUploadResponse.id;  // ✅ CORRECT


        // 2. Send Chat Completion with File Context
        const prompt = `
You are a resume parser. Given the PDF file, extract the following fields and return in JSON format:
- fullName
- email
- phone
- skills (array)
- experience (array of { company, role, duration })
- education (array of { degree, institution, year })
`;

        const response = await openai.createChatCompletion({
            model: 'gpt-3.5-turbo',
            messages: [
                {
                    role: 'user',
                    content: [
                        { type: 'text', text: prompt },
                        { type: 'file', file_id: fileId }
                    ]
                }
            ],
        });

        const parsedData = response.data.choices[0].message?.content;
        return  parsedData ;
    } catch (error) {
        console.error('Error processing PDF via OpenAI:', error);
        return error;
    }
};
