/**
 * Pricing Engine Service
 * Calculates the breakdown and final price for a walk.
 */

// Default configuration so we don't need to seed the DB for the demo
const config = {
  base_15min: 150,
  base_30min: 250,
  base_45min: 350,
  base_60min: 450,
  size_mult_small: 1.0,
  size_mult_medium: 1.2,
  size_mult_large: 1.5,
  size_mult_giant: 2.0,
  slot_mult_early: 1.1,
  slot_mult_morning: 1.0,
  slot_mult_afternoon: 1.0,
  slot_mult_evening: 1.15,
  slot_mult_night: 1.2,
  dogs_mult_2: 1.7,
  dogs_mult_3: 2.2,
  needs_fee_aggressive: 100,
  needs_fee_reactive: 100,
  needs_fee_senior: 50,
  needs_fee_medical: 75,
  discount_3x_week: 0.10,
  discount_5x_week: 0.15,
  discount_daily: 0.20
};

const getEstimate = async (params) => {
  const { duration_min, size_category, slot, dog_count, special_needs = [], frequency } = params;

  // 2. Base duration price
  const basePriceKey = `base_${duration_min}min`;
  const base_price = config[basePriceKey] || 0;

  // 3. Size multiplier
  const sizeMultKey = `size_mult_${size_category}`;
  const size_multiplier = config[sizeMultKey] || 1.0;

  // 4. Slot multiplier
  const slotMultKey = `slot_mult_${slot}`;
  const slot_multiplier = config[slotMultKey] || 1.0;

  // 5. Dog count multiplier
  let dogs_multiplier = 1.0;
  if (dog_count === 2) {
    dogs_multiplier = config['dogs_mult_2'] || 1.7;
  } else if (dog_count >= 3) {
    dogs_multiplier = config['dogs_mult_3'] || 2.2;
  }

  // 6. Special needs fees
  let special_needs_fees = 0;
  const breakdown_needs = [];
  special_needs.forEach(need => {
    const feeKey = `needs_fee_${need}`;
    const fee = config[feeKey] || 0;
    if (fee > 0) {
      special_needs_fees += fee;
      breakdown_needs.push({ need, fee });
    }
  });

  // 7. Frequency discount
  let frequency_discount = 0;
  if (frequency && frequency !== 'once') {
    const discountKey = `discount_${frequency}`;
    const discountPct = config[discountKey] || 0;
    frequency_discount = base_price * discountPct;
  }

  // Final Price Calculation:
  // final_price = base_duration_price * size_multiplier * slot_multiplier * dogs_multiplier + special_needs_fees - frequency_discount
  const subtotal = base_price * size_multiplier * slot_multiplier * dogs_multiplier;
  const final_price = subtotal + special_needs_fees - frequency_discount;

  return {
    base_price,
    final_price: Math.max(0, final_price),
    breakdown: {
      duration: { min: duration_min, price: base_price },
      multipliers: {
        size: size_multiplier,
        slot: slot_multiplier,
        dogs: dogs_multiplier
      },
      additions: {
        special_needs: breakdown_needs,
        total_needs_fee: special_needs_fees
      },
      discounts: {
        frequency,
        amount: frequency_discount
      }
    }
  };
};

module.exports = { getEstimate };
