type NumberTypes = {
  min: number;
  max: number;
  exclude: number;
};

export const generateNumberBetween = ({
  min,
  max,
  exclude,
}: NumberTypes): number => {
  if (min >= max) {
    throw new Error("Invalid range: min must be less than max");
  }

  const rndmNum = Math.floor(Math.random() * (max - min)) + min;

  if (rndmNum === exclude) {
    return generateNumberBetween({ min, max, exclude });
  } else {
    return rndmNum;
  }
};
