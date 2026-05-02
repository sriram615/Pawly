const cron = require('node-cron');
const db = require('../db/client');
const walkerService = require('../services/walkerService');
const bookingService = require('../services/bookingService');

/**
 * Job 1: Walker Matching for Upcoming Bookings (Every 2 mins)
 * Matches pending bookings within 48h with available walkers.
 */
const startWalkerMatchingJob = () => {
  cron.schedule('*/2 * * * *', async () => {
    console.log('[CRON] Running Walker Matching Job...');
    try {
      const result = await db.query(
        "SELECT * FROM bookings WHERE status = 'pending' AND walker_id IS NULL AND scheduled_date <= CURRENT_DATE + INTERVAL '2 days'"
      );
      
      for (const booking of result.rows) {
        // Simple matching logic based on slot and day_of_week
        const matchingWalkers = await walkerService.getAvailable({
          slot: booking.slot,
          date: booking.scheduled_date,
          pet_id: booking.pet_ids[0], // Simplified: match based on first pet
        });

        if (matchingWalkers.length > 0) {
          const walker = matchingWalkers[0]; // Take first match
          console.log(`[NOTIFICATION STUB] { walker_id: "${walker.id}", booking_id: "${booking.id}", message: "New booking available!" }`);
        }
      }
    } catch (err) {
      console.error('[CRON ERROR] Walker Matching:', err.message);
    }
  });
};

/**
 * Job 2: Subscription Renewal (Daily)
 * Creates the next booking for active subscriptions.
 */
const startSubscriptionRenewalJob = () => {
  cron.schedule('0 0 * * *', async () => {
    console.log('[CRON] Running Subscription Renewal Job...');
    try {
      const result = await db.query(
        "SELECT * FROM subscriptions WHERE is_active = true AND next_booking_date = CURRENT_DATE"
      );

      for (const sub of result.rows) {
        // Create next booking
        await bookingService.create(sub.owner_id, {
          walker_id: sub.preferred_walker_id,
          pet_ids: sub.pet_ids,
          duration_min: sub.duration_min,
          slot: sub.slot,
          scheduled_date: sub.next_booking_date,
          frequency: sub.frequency
        });

        // Advance next_booking_date
        const nextDate = new Date(sub.next_booking_date);
        const days = sub.frequency === 'daily' ? 1 : 7;
        nextDate.setDate(nextDate.getDate() + days);

        await db.query(
          "UPDATE subscriptions SET next_booking_date = $1 WHERE id = $2",
          [nextDate, sub.id]
        );
      }
    } catch (err) {
      console.error('[CRON ERROR] Subscription Renewal:', err.message);
    }
  });
};

module.exports = { startWalkerMatchingJob, startSubscriptionRenewalJob };
