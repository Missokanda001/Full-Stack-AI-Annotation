function sum(a: number, b: number): number {
  return a + b;
}

describe("Sum function", () => {
  test("adds two positive numbers", () => {
    expect(sum(2, 3)).toBe(5);
  });

  test("adds negative numbers", () => {
    expect(sum(-2, -3)).toBe(-5);
  });

  test("adds a positive and negative number", () => {
    expect(sum(10, -4)).toBe(6);
  });

  test("adds zero correctly", () => {
    expect(sum(7, 0)).toBe(7);
  });

  test("adds decimal numbers", () => {
    expect(sum(0.1, 0.2)).toBeCloseTo(0.3);
  });
});