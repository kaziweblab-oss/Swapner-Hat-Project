export const ROLE = {
  GUEST: "guest",
  USER: "user",
  VENDOR: "vendor",
  ADMIN: "admin",
} as const;

export type Role = (typeof ROLE)[keyof typeof ROLE];
