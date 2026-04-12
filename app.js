const express = require('express');
const app = express();
const port = 3000;

app.use(express.static('public'));
app.use(express.json());

app.get('/about', (req, res) => { 
  res.send('Your about page content here');
});

app.get('/api/time', (req, res) => {
  res.json({
    time: new Date().toLocaleTimeString(),
    date: new Date().toLocaleDateString()
  });
});

app.get('/api/greeting',(req, res) => 
  {const name = req.query.name || 'World';
    res.json({greeting: 'Hello, ' +name+'!'})
; });

app.get ('/about', (req, res) => {
  res.json({ time: new Date().toLocaleTimeString(),
    date: new Date().toLocaleDateString()
  });
})

app.get('/contact', (_req, res) => {
  res.sendFile('contact.html', { root: 'public' });
});

app.get('/add-bookmark', (_req, res) => {
  res.sendFile('add-bookmark.html', { root: 'public' });
});

app.post('/api/bookmarks', (req, res) => {
  const { title, url, note, folder, tags } = req.body;
  if (!title || !url) {
    return res.status(400).json({ error: 'Title and URL are required.' });
  }
  console.log(`[bookmark] title=${title} url=${url} folder=${folder || ''} tags=${(tags || []).join(',')} note=${note || ''}`);
  res.json({ ok: true });
});

app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'All fields are required.' });
  }
  console.log(`[contact] from=${email} name=${name} message=${message}`);
  res.json({ ok: true });
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});