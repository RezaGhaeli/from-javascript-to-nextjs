import express from 'express';

const app = express();

app.get('/', (req, res) => {
  res.send("Let's start with Express");
});

app.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});
