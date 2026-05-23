export const getGreeting = (date: Date = new Date()) => {
  const hour = date.getHours();
  if (hour < 12) {
    return "Goodmorning";
  } else if (hour < 18) {
    return "Goodafternoon";
  } else {
    return "Good evening";
  }
};
