const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const logsDir = path.join(__dirname, 'logs');
if (!fs.existsSync(logsDir)) fs.mkdirSync(logsDir);

app.get('/api/demo', (req, res) => {
  const logMessage = `Request ${new Date().toISOString()} from ${req.ip}\n`;
  fs.appendFileSync(path.join(logsDir, 'access.log'), logMessage);

  res.json({
    git: {
      title: 'Advanced Git Workflow',
      detail: 'PR, Code Review, Squash Merge'
    },
    docker: {
      title: 'Advanced Docker',
      detail: 'Compose, Healthcheck, Multi-stage'
    }
  });
});

app.listen(PORT, () => {
  console.log('Backend running on port', PORT);
});
