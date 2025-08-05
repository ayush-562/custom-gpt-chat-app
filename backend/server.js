import express from 'express';
import 'dotenv/config';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cors());

app.get('/', (req, res) => {
  res.send('Welcome to the ReGPT backend server!');
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

// Endpoint to test OpenAI API integration
app.post('/test', async (req, res) => {
  const options = {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`
    },
    body: JSON.stringify({   // request body for OpenAI API
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'user',
          content: req.body.message || 'Hello, how can I assist you today?',
        },]
    }),
  };
  
  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', options);
    const data = await response.json();

    console.log('Response from OpenAI:', data.choices[0].message.content);

    if (!response.ok) {
      throw new Error(`OpenAI API error: ${data.error.message}`);
    }
    res.json(data.choices[0].message.content);
  } catch (error) {
    console.error('Error fetching from OpenAI API:', error);
    res.status(500).send('Internal Server Error');
  }
  res.status(200).send('Test endpoint hit successfully');
});
