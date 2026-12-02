import { describe, expect, it } from "vitest";
import {
  hashPassword,
  hashSessionToken,
  issueSessionToken,
  verifyPassword,
} from "../helpers/auth.js";

describe("admin authentication helpers", () => {
  it("hashes and verifies passwords without storing the plain text", async () => {
    const passwordHash = await hashPassword("a-secure-admin-password");

    expect(passwordHash).not.toContain("a-secure-admin-password");
    expect(await verifyPassword("a-secure-admin-password", passwordHash)).toBe(
      true,
    );
    expect(await verifyPassword("the-wrong-password", passwordHash)).toBe(false);
  });

  it("rejects weak passwords when hashing", async () => {
    await expect(hashPassword("short")).rejects.toThrow(
      "at least 12 characters",
    );
  });

  it("creates opaque session tokens with stable hashes", () => {
    const firstSession = issueSessionToken();
    const secondSession = issueSessionToken();

    expect(firstSession.token).not.toBe(secondSession.token);
    expect(firstSession.tokenHash).toBe(hashSessionToken(firstSession.token));
    expect(firstSession.tokenHash).toHaveLength(64);
    expect(firstSession.expiresAt.getTime()).toBeGreaterThan(Date.now());
  });
});
