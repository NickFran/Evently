import "dotenv/config";
import bcrypt from "bcrypt";
import { z } from "zod";

export const registerSchema = z.object({
  email: z.email(),
  username: z.string()
  .min(Number(process.env.MIN_USERNAME_LENGTH))
  .max(Number(process.env.MAX_USERNAME_LENGTH))
  .regex(/^[A-Za-z0-9_]+$/),
  user_password: z
    .string()
    .min(Number(process.env.MIN_PASSWORD_LENGTH))
    .refine((password) => Buffer.byteLength(password, "utf8") <= 72, {
      message: "Password must be at most 72 bytes",
    }),
});

export const hashPassword = async (password: string): Promise<string> => {
    const saltRounds = Number(process.env.SALT_ROUNDS);
    return await bcrypt.hash(password, saltRounds);
};

export const comparePassword = async (password: string, hash: string): Promise<boolean> => {
    return await bcrypt.compare(password, hash);
};

export function doCredentialsMeetRequirements(
  password: string,
  email: string,
  username: string
): boolean {
  return registerSchema.safeParse({
    email,
    username,
    user_password: password,
  }).success;
}

export function keepAllowedKeys(
  body: unknown,
  allowedKeys: readonly string[]
): Record<string, unknown> {
  if (body === null || typeof body !== "object" || Array.isArray(body)) {
    return {};
  }

  const allowedSet = new Set(allowedKeys);

  return Object.fromEntries(
    Object.entries(body).filter(([key]) => allowedSet.has(key))
  );
}

export function areAllExpectedKeysPresent(
  body: unknown,
  expectedKeys: readonly string[]
): boolean {
  if (body === null || typeof body !== "object" || Array.isArray(body)) {
    return false;
  }
  return expectedKeys.every((key) => Object.hasOwn(body, key));
}