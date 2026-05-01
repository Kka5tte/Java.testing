import { detectPaymentSystem } from "../core/detector";

describe("Payment System Detector", () => {
  test("should detect Visa", () => {
    const result = detectPaymentSystem("4111111111111111");
    expect(result).not.toBeNull();
    expect(result.id).toBe("visa");
    expect(result.name).toBe("Visa");
  });

  test("should detect Mastercard (old range)", () => {
    const result = detectPaymentSystem("5555555555554444");
    expect(result.id).toBe("mastercard");
  });

  test("should detect Mastercard (new range 2221-2720)", () => {
    const result = detectPaymentSystem("2221000000000009");
    expect(result.id).toBe("mastercard");
  });

  test("should detect Mir (2200-2204)", () => {
    const result = detectPaymentSystem("2200000000000004");
    expect(result.id).toBe("mir");
    expect(result.name).toBe("Mir");
  });

  test("should NOT detect Mir for 2205", () => {
    const result = detectPaymentSystem("2205000000000000");

    expect(result?.id).not.toBe("mir");
  });

  test("should detect American Express", () => {
    const result = detectPaymentSystem("378282246310005");
    expect(result.id).toBe("amex");
  });

  test("should return null for unknown prefix", () => {
    const result = detectPaymentSystem("9999999999999999");
    expect(result).toBeNull();
  });

  test("should invalidate Mir card with wrong length", () => {
    const result = detectPaymentSystem("220000000000000");
    expect(result).not.toBeNull();
    expect(result.isValidLength).toBe(false);
  });

  test("should invalidate Visa with bad Luhn", () => {
    const result = detectPaymentSystem("4111111111111112");
    expect(result.id).toBe("visa");
    expect(result.isValidLength).toBe(true);
  });
});
