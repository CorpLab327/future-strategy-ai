export const HERO_DURATION = 14.5;
export const heroStageAt = (time: number) => {
  const seconds = ((time % HERO_DURATION) + HERO_DURATION) % HERO_DURATION;
  if (seconds < 2) return 0;
  if (seconds < 4.5) return 1;
  if (seconds < 7) return 2;
  if (seconds < 10) return 3;
  return 4;
};