export const calculateCost = ({ distance, estimatedTime, passengers }) => {
  const dist = parseFloat(distance); // in kilometers
  const time = parseFloat(estimatedTime); // in minutes
  const pax = parseInt(passengers);

  // === Pricing rules ===
  const isSmallGroup = pax <= 4;

  const baseFee = isSmallGroup ? 44 : 80; // Starting fee
  const perMinuteRate = isSmallGroup ? 21 : 27; // 1260/60 and 1600/60
  const perKmRate = isSmallGroup ? 14 : 32;

  // === Cost calculation ===
  const distanceCost = dist * perKmRate;
  const timeCost = time * perMinuteRate;
  const total = baseFee + distanceCost + timeCost;

  // === Round to nearest whole SEK ===
  return Math.round(total);
};
