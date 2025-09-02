const Calculator = require("./calculator");

function runTests() {
  const calc = new Calculator();
  let passed = 0;
  let total = 0;

  function test(description, actual, expected) {
    total++;
    if (Math.abs(actual - expected) < 0.0001) {
      console.log(`✅ ${description}`);
      passed++;
    } else {
      console.log(`❌ ${description} - Expected: ${expected}, Got: ${actual}`);
    }
  }

  function testExpression(description, expression, expected) {
    total++;
    try {
      const actual = calc.evaluate(expression);
      if (Math.abs(actual - expected) < 0.0001) {
        console.log(`✅ ${description}`);
        passed++;
      } else {
        console.log(
          `❌ ${description} - Expected: ${expected}, Got: ${actual}`
        );
      }
    } catch (error) {
      console.log(`❌ ${description} - Error: ${error.message}`);
    }
  }

  console.log("🧮 Running Calculator Tests\n");

  // Basic operations
  console.log("📊 Basic Operations:");
  test("Addition: 5 + 3", calc.add(5, 3), 8);
  test("Subtraction: 10 - 4", calc.subtract(10, 4), 6);
  test("Multiplication: 6 * 7", calc.multiply(6, 7), 42);
  test("Division: 15 / 3", calc.divide(15, 3), 5);

  // Advanced operations
  console.log("\n🔬 Advanced Operations:");
  test("Power: 2^3", calc.power(2, 3), 8);
  test("Square root: √16", calc.sqrt(16), 4);
  test("Factorial: 5!", calc.factorial(5), 120);
  test("Sine: sin(π/2)", calc.sin(Math.PI / 2), 1);
  test("Cosine: cos(0)", calc.cos(0), 1);
  test("Natural log: ln(e)", calc.log(Math.E), 1);
  test("Log base 10: log₁₀(100)", calc.log10(100), 2);

  // Expression evaluation
  console.log("\n🧮 Expression Evaluation:");
  testExpression("Simple expression: 2 + 3 * 4", "2 + 3 * 4", 14);
  testExpression("With parentheses: (2 + 3) * 4", "(2 + 3) * 4", 20);
  testExpression("With power: 2^3 + 1", "2^3 + 1", 9);
  testExpression("With sqrt: sqrt(16) + 2", "sqrt(16) + 2", 6);
  testExpression(
    "Complex: sqrt(16) + sin(pi/2) * 3^2",
    "sqrt(16) + sin(pi/2) * 3^2",
    13
  );

  // Error handling
  console.log("\n⚠️  Error Handling:");
  total++;
  try {
    calc.divide(5, 0);
    console.log("❌ Division by zero should throw error");
  } catch (error) {
    console.log("✅ Division by zero throws error");
    passed++;
  }

  total++;
  try {
    calc.sqrt(-1);
    console.log("❌ Square root of negative should throw error");
  } catch (error) {
    console.log("✅ Square root of negative throws error");
    passed++;
  }

  total++;
  try {
    calc.factorial(-1);
    console.log("❌ Factorial of negative should throw error");
  } catch (error) {
    console.log("✅ Factorial of negative throws error");
    passed++;
  }

  // History functionality
  console.log("\n📜 History Functionality:");
  calc.clearHistory();
  calc.evaluate("2 + 2");
  calc.evaluate("3 * 3");

  total++;
  const history = calc.getHistory();
  if (history.length === 2) {
    console.log("✅ History stores calculations");
    passed++;
  } else {
    console.log(`❌ History should have 2 items, got ${history.length}`);
  }

  total++;
  calc.clearHistory();
  if (calc.getHistory().length === 0) {
    console.log("✅ History clears correctly");
    passed++;
  } else {
    console.log("❌ History should be empty after clear");
  }

  // Summary
  console.log(`\n📊 Test Results: ${passed}/${total} tests passed`);

  if (passed === total) {
    console.log("🎉 All tests passed! Calculator is working correctly.");
    return true;
  } else {
    console.log("❌ Some tests failed. Please check the implementation.");
    return false;
  }
}

// Run tests if this file is executed directly
if (require.main === module) {
  runTests();
}

module.exports = { runTests };
