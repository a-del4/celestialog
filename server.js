const express = require('express');
const path = require('path');
require('dotenv').config();
const { PrismaClient } = require('@prisma/client');

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// Routes
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Get all observations
app.get('/api/observations', async (req, res) => {
  try {
    const observations = await prisma.observation.findMany();
    // Sort by date in descending order (most recent first)
    observations.sort((a, b) => {
      const dateA = new Date(a.date);
      const dateB = new Date(b.date);
      return dateB - dateA;
    });
    res.json(observations);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch observations' });
  }
});

// Get single observation
app.get('/api/observations/:id', async (req, res) => {
  try {
    const observation = await prisma.observation.findUnique({
      where: { id: req.params.id }
    });
    if (!observation) {
      return res.status(404).json({ error: 'Observation not found' });
    }
    res.json(observation);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch observation' });
  }
});

// Create observation
app.post('/api/observations', async (req, res) => {
  try {
    const { astronomicalObject, objectType, notes, location, date, time } = req.body;
    const observation = await prisma.observation.create({
      data: {
        astronomicalObject,
        objectType,
        notes,
        location,
        date,
        time
      }
    });
    res.status(201).json(observation);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to create observation' });
  }
});

// Update observation
app.put('/api/observations/:id', async (req, res) => {
  try {
    const { astronomicalObject, objectType, notes, location, date, time } = req.body;
    const observation = await prisma.observation.update({
      where: { id: req.params.id },
      data: {
        astronomicalObject,
        objectType,
        notes,
        location,
        date,
        time
      }
    });
    res.json(observation);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to update observation' });
  }
});

// Delete observation
app.delete('/api/observations/:id', async (req, res) => {
  try {
    await prisma.observation.delete({
      where: { id: req.params.id }
    });
    res.json({ message: 'Observation deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to delete observation' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
