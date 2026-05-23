export const getButtonSize = (width: number) => {
  if (width < 380) return 30;
  if (width < 480) return 34;
  return 40;
};
