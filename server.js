const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

let users = [
  { id: 1, name: 'Alice', available: true },
  { id: 2, name: 'Bob', available: false },
  { id: 3, name: 'Charlie', available: true }
];

app.get('/users', (req, res) => res.json(users));

app.patch('/users/:id', (req, res) => {
  const id = Number(req.params.id);
  const user = users.find(u => u.id === id);
  if (!user) return res.status(404).json({ error: 'User not found' });

  user.available = !!req.body.available;
  res.json(user);
});

app.listen(5001, () =>
  console.log('Server running on http://localhost:5001')
);