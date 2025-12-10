export const getRandomMotivationalLine = () => {
  const lines = [
    'Keep the momentum going!',
    'Stay focused and unstoppable!',
    "You're on fire—don't let up!",
    'Keep pushing forward; greatness awaits!',
    'Momentum builds success—ride the wave!',
    "You're doing amazing; stay in the zone!",
    'Keep the energy high and the progress steady!',
    'Every step forward is a step closer to victory!',
    "Keep the rhythm alive; you're crushing it!",
    "You're in the flow—keep moving!",
    'Stay consistent; the results will follow!',
  ];

  const randomIndex = Math.floor(Math.random() * lines.length);
  return lines[randomIndex];
};

export function lightenColor(color, percent) {
  const num = parseInt(color?.replace('#', ''), 16);

  // Extract RGB components
  const R = (num >> 16) & 0xff;
  const G = (num >> 8) & 0xff;
  const B = num & 0xff;

  // Calculate brightness (perceived luminance)
  const brightness = 0.299 * R + 0.587 * G + 0.114 * B;

  // Adjust the amount of lightening based on brightness
  const maxBrightness = 180; // Prevent the color from becoming too close to white
  const adjustedPercent = brightness > maxBrightness ? percent / 2 : percent;

  // Calculate the new RGB values
  const amt = Math.round(1.55 * adjustedPercent);
  const newR = Math.min(255, Math.max(0, R + amt));
  const newG = Math.min(255, Math.max(0, G + amt));
  const newB = Math.min(255, Math.max(0, B + amt));

  // Convert back to hex format
  return (
    '#' + ((1 << 24) + (newR << 16) + (newG << 8) + newB).toString(16).slice(1)
  );
}

export function darkenColor(color, percent) {
  const num = parseInt(color?.replace('#', ''), 16),
    amt = Math.round(2.55 * percent),
    R = (num >> 16) - amt,
    G = ((num >> 8) & 0x00ff) - amt,
    B = (num & 0x0000ff) - amt;
  return (
    '#' +
    (
      0x1000000 +
      (R < 255 ? (R < 0 ? 0 : R) : 255) * 0x10000 +
      (G < 255 ? (G < 0 ? 0 : G) : 255) * 0x100 +
      (B < 255 ? (B < 0 ? 0 : B) : 255)
    )
      .toString(16)
      .slice(1)
  );
}
