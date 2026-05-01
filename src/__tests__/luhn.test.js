import { luhnCheck, sanitize, formatCardNumber } from "../core/luhn";

describe("Luhn Algorithm & Utilities", () => {
  test("should validate correct Visa number", () => {
    expect(luhnCheck("4111111111111111")).toBe(true);
  });

  test("should validate correct Mastercard number", () => {
    expect(luhnCheck("5555555555554444")).toBe(true);
  });

  test("should validate correct Mir number", () => {
    expect(luhnCheck("2200123456789012")).toBe(false);

    expect(luhnCheck("2200000000000004")).toBe(true);
  });

  test("should reject invalid Luhn number", () => {
    expect(luhnCheck("4111111111111112")).toBe(false);
  });

  test("should sanitize input", () => {
    expect(sanitize("4111 1111 1111 1111")).toBe("4111111111111111");
    expect(sanitize("4111-1111")).toBe("41111111");
  });

  test("should format card number", () => {
    expect(formatCardNumber("4111111111111111")).toBe("4111 1111 1111 1111");
    expect(formatCardNumber("378282246310005")).toBe("3782 8224 6310 005");
  });
});
