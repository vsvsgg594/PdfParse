import pdfParse from 'pdf-parse';

export const extractTextFromPDF = async () => {
    const data = await pdfParse(buffer);
    return data.text;
};