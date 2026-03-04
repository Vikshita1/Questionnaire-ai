import OpenAI from 'openai';

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY || '',
});

export const generateEmbedding = async (text: string) => {
    const response = await openai.embeddings.create({
        model: 'text-embedding-3-small',
        input: text.replace(/\n/g, ' '),
    });
    return response.data[0].embedding;
};

export const getAICompletion = async (prompt: string, systemPrompt: string = 'You are a helpful assistant.') => {
    const response = await openai.chat.completions.create({
        model: 'gpt-4o',
        messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: prompt },
        ],
        temperature: 0.2,
    });
    return response.choices[0].message.content;
};

export const parseQuestionnaire = async (text: string) => {
    const systemPrompt = `You are an expert at parsing structured security questionnaires. 
  Extract each individual question from the provided text and return them as a JSON array of strings. 
  Exclude any introductory text or headers that are not questions.`;

    const response = await getAICompletion(text, systemPrompt);
    try {
        return JSON.parse(response || '[]');
    } catch (e) {
        console.error('Failed to parse AI response as JSON:', response);
        return [];
    }
};
