const express = require('express');
const cors = require('cors');
const multer = require('multer');
const PDFParser = require('pdf2json');
require('dotenv').config({ path: '../.env' });

const app = express();
const upload = multer({ storage: multer.memoryStorage() });

app.use(cors({ origin: 'http://localhost:3000' }));
app.use(express.json());
app.options('/analyze', cors());

app.post('/analyze', upload.single('file'), async (req, res) => {
  console.log('Request received');

  try {
    let submissionText = '';

    if (req.file) {
      submissionText = await new Promise((resolve, reject) => {
        const pdfParser = new PDFParser();
        pdfParser.on('pdfParser_dataReady', data => {
          const text = data.Pages
            .flatMap(page => page.Texts)
            .map(t => decodeURIComponent(t.R.map(r => r.T).join('')))
            .join(' ');
          resolve(text);
        });
        pdfParser.on('pdfParser_dataError', reject);
        pdfParser.parseBuffer(req.file.buffer);
      });
      console.log('Extracted text length:', submissionText.length);
    } else {
      submissionText = req.body.submissionText;
    }

    const similarityScore = req.body.similarityScore || 74;

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.REACT_APP_ANTHROPIC_KEY,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 400,
        messages: [{
          role: 'user',
          content: `You are an academic integrity assistant analyzing a student submission.

Analyze the following text and respond in JSON format only, with no other text:
{
  "score": <integer 0-100 representing suspicion level>,
  "explanation": "<3-4 sentences explaining signals for instructor review>"
}

Scoring guide:
- 0-20: Clean, original student voice, no concerns
- 21-40: Minor concerns, some paraphrasing without citation
- 41-60: Moderate concerns, style inconsistencies or uncited sources
- 61-80: High concern, likely external sources or AI assistance
- 81-100: Very high concern, strong evidence of plagiarism or AI generation

Do not accuse the student. Frame findings as signals for instructor review.

Submission text:
${submissionText}`
        }]
      })
    });

    const data = await response.json();
    const raw = data.content[0].text;
    const result = JSON.parse(raw.replace(/```json|```/g, '').trim());
    console.log('Score:', result.score, 'Explanation length:', result.explanation.length);
    res.status(200).json({
      score: result.score,
      explanation: result.explanation
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Analysis failed' });
  }
});

app.listen(3001, () => {
  console.log('Server running on port 3001');
});