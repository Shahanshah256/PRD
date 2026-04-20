const express = require('express');
const prisma = require('../config/db');
const { authMiddleware } = require('../middleware/authMiddleware');

const router = express.Router();

// Get scores for logged-in user
router.get('/', authMiddleware, async (req, res) => {
  try {
    const scores = await prisma.score.findMany({
      where: { userId: req.user.id },
      orderBy: { date: 'desc' },
    });
    res.json(scores);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Add a new score
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { value, course, date } = req.body;
    const scoreDate = new Date(date);
    
    // Check for duplicate date
    // Set hours to 0 to compare just the date portion
    const startOfDay = new Date(scoreDate);
    startOfDay.setUTCHours(0,0,0,0);
    const endOfDay = new Date(scoreDate);
    endOfDay.setUTCHours(23,59,59,999);

    const duplicate = await prisma.score.findFirst({
      where: {
        userId: req.user.id,
        date: {
          gte: startOfDay,
          lte: endOfDay
        }
      }
    });

    if (duplicate) {
      return res.status(400).json({ error: 'Score already exists for this date.' });
    }

    // Insert new score
    const newScore = await prisma.score.create({
      data: {
        userId: req.user.id,
        value: parseInt(value),
        course,
        date: scoreDate
      }
    });

    // Check count and delete oldest if > 5
    const userScores = await prisma.score.findMany({
      where: { userId: req.user.id },
      orderBy: { date: 'asc' }, // oldest first
    });

    if (userScores.length > 5) {
      const excessCount = userScores.length - 5;
      const idsToDelete = userScores.slice(0, excessCount).map(s => s.id);
      await prisma.score.deleteMany({
        where: { id: { in: idsToDelete } }
      });
    }

    res.json({ message: 'Score added successfully', score: newScore });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Delete a score manually
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    const score = await prisma.score.findUnique({ where: { id } });
    if (!score || score.userId !== req.user.id) {
      return res.status(404).json({ error: 'Score not found' });
    }

    await prisma.score.delete({ where: { id } });
    res.json({ message: 'Score deleted' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
