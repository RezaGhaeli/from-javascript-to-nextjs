const express = require('express');
const fs = require('node:fs');

const app = express();
const PORT = 3001;

app.use(express.urlencoded({ extended: true }));

function renderHtml(num1 = '', num2 = '', result = '') {
  const html = fs.readFileSync('index.html', 'utf8');
  const showResult = result === '' ? '' : 'show-result';

  return html
    .replaceAll('{{num1}}', String(num1))
    .replaceAll('{{num2}}', String(num2))
    .replaceAll('{{result}}', String(result))
    .replaceAll('{{showResult}}', showResult);
}

app.get('/', (req, res) => {
  res.send(renderHtml());
});

app.post('/multiply', (req, res) => {
  const num1 = req.body.num1;
  const num2 = req.body.num2;
  const result = num1 * num2;
  res.send(renderHtml(num1, num2, result));
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});