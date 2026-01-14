export const getMinutesBetween = (start, end) => {
  const s = new Date(start);
  const e = new Date(end);
  return Math.floor((e - s) / 60000);
};

export const isBetween = (now, start, end) => {
  const n = new Date(now).getTime();
  const s = new Date(start).getTime();
  const e = new Date(end).getTime();
  return n >= s && n <= e;
};
