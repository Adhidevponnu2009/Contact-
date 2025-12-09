// server.js
const express = require('express');
const bodyParser = require('body-parser');
const rateLimit = require('express-rate-limit'); // optional but recommended
const app = express();
app.use(bodyParser.json());

// simple limiter
const limiter = rateLimit({ windowMs: 60_000, max: 10 });
app.use('/api/contact', limiter);

app.post('/api/contact', (req, res) => {
  const { name, email, subject, message, topic, sentAt } = req.body || {};
  if(!name || !email || !subject || !message) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  // TODO: Add validation, sanitize inputs
  // Example: send email, save to DB, or push to ticketing system.
  // For demonstration we'll just log and return success.
  console.log('Contact form received:', { name, email, subject, topic, sentAt });
  // Simulate async work (e.g. send email)
  // sendEmail(...) or saveToDb(...)
  return res.json({ message: 'Received. We will reply to your email soon.' });
});

const port = process.env.PORT || 3000;
app.listen(port, ()=> console.log(`Server running on http://localhost:${port}`));