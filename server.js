const express = require('express');
const app = express();
const port = 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// In-memory data store for simplicity
let cards = [
  { id: 1, suit: 'Hearts', value: 'Ace' },
  { id: 2, suit: 'Diamonds', value: 'King' },
  { id: 3, suit: 'Clubs', value: 'Queen' },
];

let nextId = cards.length > 0 ? Math.max(...cards.map(card => card.id)) + 1 : 1;

// Utility to find a card by ID
const findCard = (id) => cards.find(card => card.id === parseInt(id));

// --- API Endpoints ---

// 1. GET /cards - List all cards
app.get('/cards', (req, res) => {
  res.status(200).json(cards);
});

// 2. GET /cards/:id - Retrieve a specific card by ID
app.get('/cards/:id', (req, res) => {
  const card = findCard(req.params.id);
  if (card) {
    res.status(200).json(card);
  } else {
    res.status(404).json({ message: `Card with ID ${req.params.id} not found.` });
  }
});

// 3. POST /cards - Add a new card
app.post('/cards', (req, res) => {
  const { suit, value } = req.body;

  // Simple validation
  if (!suit || !value) {
    return res.status(400).json({ message: 'Both suit and value are required.' });
  }

  const newCard = {
    id: nextId++,
    suit: suit,
    value: value,
  };

  cards.push(newCard);
  // 201 Created status
  res.status(201).json(newCard);
});

// 4. DELETE /cards/:id - Delete a card by ID
app.delete('/cards/:id', (req, res) => {
  const initialLength = cards.length;
  cards = cards.filter(card => card.id !== parseInt(req.params.id));

  if (cards.length < initialLength) {
    // 204 No Content status on successful deletion
    res.status(204).send();
  } else {
    res.status(404).json({ message: `Card with ID ${req.params.id} not found.` });
  }
});

// Start the server
app.listen(port, () => {
  console.log(`Card Collection API listening at http://localhost:${port}`);
});
