export const isEmailCorrect = (email: string): boolean => {
  return email.includes("@");
};

export const isPasswordCorrect = (
  password: string,
  confirmPassword: string,
): boolean => {
  return password === confirmPassword;
};
