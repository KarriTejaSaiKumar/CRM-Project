const { calculateGrade, isPassed, calculatePercentage } = require('../js/result');
describe("Assessment Logic Tests", () => {

test("Grade Calculation", () => {
expect(calculateGrade(85)).toBe("A");
});

test("Percentage Calculation", () => {
expect(calculatePercentage(8,10)).toBe(80);
});

test("Pass fail logic", () => {
expect(isPassed(50)).toBe(true);
});

});