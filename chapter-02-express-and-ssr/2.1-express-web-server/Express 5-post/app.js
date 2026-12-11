import express from 'express';
import path from 'node:path';

const app = express();

app.get('/', (req, res) => {
  res.sendFile(path.join(import.meta.dirname, 'views', 'index.html'));
});

app.post('/submit', (req, res) => {
  res.send('<h1>Thanks — your form was received.</h1>');
});

app.get('/about', (req, res) => {
  res.send('<h1>About this app</h1>');
});

app.get('/contact', (req, res) => {
  res.send('<h1>Contact</h1>');
});

// Route parameters: /member/reza, /member/Rocket/planet/Halfworld
app.get('/member/:name', (req, res) => {
  res.send(`Requested member: ${req.params.name}`);
});

app.get('/member/:name/planet/:home', (req, res) => {
  res.send(`${req.params.name} from planet ${req.params.home}`);
});

// Query string: /search?term=express&limit=10
app.get('/search', (req, res) => {
  res.send(`Searching for ${req.query.term}, showing ${req.query.limit}`);
});

// must be last — it matches anything that got this far
app.use((req, res) => {
  res.status(404).send('<h1>404</h1><p>No such page.</p>');
});

app.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});
