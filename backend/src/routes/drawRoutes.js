const express = require('express');
const prisma = require('../config/db');
const { authMiddleware, adminMiddleware } = require('../middleware/authMiddleware');

const router = express.Router();

// Get all draws
router.get('/', authMiddleware, async (req, res) => {
  try {
    const draws = await prisma.draw.findMany({
      orderBy: { ranAt: 'desc' },
      include: {
        winners: {
          include: { user: { select: { firstName: true, lastName: true } } }
        },
        charityDonation: {
          include: { charity: { select: { name: true } } }
        }
      }
    });
    res.json(draws);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Run monthly draw (Admin only)
router.post('/run', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const { monthYear, totalPrizePoolStr } = req.body;
    let totalPrizePool = parseFloat(totalPrizePoolStr) || 10000; // default 10k for simulation

    // Get eligible users (active subscription & have at least 1 score)
    // To simplify for the PRD, we just take users who have submitted scores recently
    const eligibleUsers = await prisma.user.findMany({
      where: {
        scores: { some: {} },
        // For production, check subscription status:
        // subscription: { status: 'ACTIVE' }
      },
      select: { id: true }
    });

    if (eligibleUsers.length < 3) {
      return res.status(400).json({ error: 'Not enough eligible users to run the draw. Need at least 3.' });
    }

    // Shuffle users
    const shuffled = eligibleUsers.sort(() => 0.5 - Math.random());
    const winnersIds = shuffled.slice(0, 3);

    // Calculate distributions
    // Prize pool calculation (40%, 35%, 25% of the winners cut). Let's say winners cut is 90% of total pool. 
    // Charity is 10%
    const charityCut = totalPrizePool * 0.10;
    const distributedPool = totalPrizePool * 0.90;

    const firstPrize = distributedPool * 0.40;
    const secondPrize = distributedPool * 0.35;
    const thirdPrize = distributedPool * 0.25;

    // First charity
    let charity = await prisma.charity.findFirst();
    if (!charity) {
      charity = await prisma.charity.create({
        data: { name: 'Global Golf Foundation', description: 'Supporting youth golf programs.' }
      });
    }

    // Wrap in transaction
    const drawResult = await prisma.$transaction(async (tx) => {
      const newDraw = await tx.draw.create({
        data: {
          monthYear,
          totalPrizePool
        }
      });

      const w1 = await tx.winner.create({
        data: { drawId: newDraw.id, userId: winnersIds[0].id, prizeAmount: firstPrize, prizeTier: 1 }
      });
      const w2 = await tx.winner.create({
        data: { drawId: newDraw.id, userId: winnersIds[1].id, prizeAmount: secondPrize, prizeTier: 2 }
      });
      const w3 = await tx.winner.create({
        data: { drawId: newDraw.id, userId: winnersIds[2].id, prizeAmount: thirdPrize, prizeTier: 3 }
      });

      const donation = await tx.charityDonation.create({
        data: {
          drawId: newDraw.id,
          charityId: charity.id,
          amount: charityCut
        }
      });

      await tx.charity.update({
        where: { id: charity.id },
        data: { totalRaised: { increment: charityCut } }
      });

      return { newDraw, winners: [w1, w2, w3], donation };
    });

    res.json({ message: 'Draw completed successfully', result: drawResult });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
