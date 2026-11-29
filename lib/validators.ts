
// Validation helpers
export const validators = {
  email: (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
  phone: (v: string) => /^\+?[1-9]\d{1,14}$/.test(v),
};
