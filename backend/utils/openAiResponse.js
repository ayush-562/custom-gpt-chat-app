import 'dotenv/config';

const getOpenAiResponse = async (message) => {
    const options = {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`
        },
        body: JSON.stringify({
            model: 'gpt-4o-mini',
            messages: [
                {
                    role: 'user',
                    content: message || 'Hello, how can I assist you today?',
                },
            ],
        }),
    };

    try {
        const response = await fetch('https://api.openai.com/v1/chat/completions', options);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(`OpenAI API error: ${data.error.message}`);
        }

        return data.choices[0].message.content;  // reply from OpenAI
    } catch (error) {
        console.error('Error fetching from OpenAI API:', error);
        throw new Error('Failed to fetch response from OpenAI');
    }
};

export default getOpenAiResponse;