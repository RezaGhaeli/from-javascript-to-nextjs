import express from 'express';
import path from 'node:path';

const app = express();

// Middleware: turn submitted form (and JSON) bodies into req.body
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use('/static', express.static('public'));

app.get('/', (req, res) => {
  res.sendFile(path.join(import.meta.dirname, 'views', 'index.html'));
});

app.post('/submit', (req, res) => {
  console.log(req.body);
  const { username, course } = req.body;
  if (!username || !course) {
    return res.status(400).send('<h1>Please fill in both fields.</h1><p><a href="/">Back</a></p>');
  }
  res.send(`<h1>Hello, ${username}</h1><p>Enjoy ${course}!</p>`);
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
