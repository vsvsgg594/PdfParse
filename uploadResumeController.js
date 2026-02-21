
import { uploadAndParseResume } from './parseResumeService.js';

export const uploadResume = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'No file uploaded' });
        }

        const pdfBuffer = req.file.buffer;

        const parsedData = await uploadAndParseResume(pdfBuffer);
        console.log("response data",parsedData);
        return res.status(200).json({ parsedData });
    } catch (error) {
        console.error('Error processing resume upload:', error);
        return res.status(500).json({ message: 'Failed to process resume' });
    }
};
