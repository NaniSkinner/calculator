const readlineSync = require("readline-sync");

class Calculator {
  constructor() {
    this.history = [];
  }

  // Basic arithmetic operations
  add(a, b) {
    return a + b;
  }

  subtract(a, b) {
    return a - b;
  }

  multiply(a, b) {
    return a * b;
  }

  divide(a, b) {
    if (b === 0) {
      throw new Error("Division by zero is not allowed");
    }
    return a / b;
  }

  // Advanced operations
  power(base, exponent) {
    return Math.pow(base, exponent);
  }

  sqrt(n) {
    if (n < 0) {
      throw new Error("Square root of negative number is not allowed");
    }
    return Math.sqrt(n);
  }

  factorial(n) {
    if (n < 0) {
      throw new Error("Factorial of negative number is not allowed");
    }
    if (n === 0 || n === 1) {
      return 1;
    }
    let result = 1;
    for (let i = 2; i <= n; i++) {
      result *= i;
    }
    return result;
  }

  sin(angle) {
    return Math.sin(angle);
  }

  cos(angle) {
    return Math.cos(angle);
  }

  tan(angle) {
    return Math.tan(angle);
  }

  log(n) {
    if (n <= 0) {
      throw new Error("Logarithm of non-positive number is not allowed");
    }
    return Math.log(n);
  }

  log10(n) {
    if (n <= 0) {
      throw new Error("Logarithm of non-positive number is not allowed");
    }
    return Math.log10(n);
  }

  // Expression evaluation
  evaluate(expression) {
    try {
      // Remove spaces and validate expression
      expression = expression.replace(/\s+/g, "");

      // Basic validation to prevent code injection
      if (!/^[0-9+\-*/.()^%\s]+$/.test(expression)) {
        // Allow more complex expressions for advanced functions
        if (
          !/^[0-9+\-*/.()^%\ssincostan,logsqrtpifactorial]+$/.test(expression)
        ) {
          throw new Error("Invalid characters in expression");
        }
      }

      // Replace common mathematical functions
      expression = expression.replace(/\bpi\b/g, Math.PI.toString());
      expression = expression.replace(/\be\b/g, Math.E.toString());
      expression = expression.replace(/sqrt\(([^)]+)\)/g, "Math.sqrt($1)");
      expression = expression.replace(/sin\(([^)]+)\)/g, "Math.sin($1)");
      expression = expression.replace(/cos\(([^)]+)\)/g, "Math.cos($1)");
      expression = expression.replace(/tan\(([^)]+)\)/g, "Math.tan($1)");
      expression = expression.replace(/log\(([^)]+)\)/g, "Math.log($1)");
      expression = expression.replace(/\^/g, "**");

      const result = Function('"use strict"; return (' + expression + ")")();

      // Add to history
      this.history.push({
        expression: expression,
        result: result,
        timestamp: new Date().toISOString(),
      });

      return result;
    } catch (error) {
      throw new Error(`Invalid expression: ${error.message}`);
    }
  }

  // Get calculation history
  getHistory() {
    return this.history;
  }

  // Clear history
  clearHistory() {
    this.history = [];
  }

  // Display menu
  displayMenu() {
    console.log("\n🧮 Calculator App");
    console.log("==================");
    console.log("1. Basic Operations (+, -, *, /)");
    console.log("2. Advanced Operations (^, sqrt, sin, cos, tan, log)");
    console.log("3. Expression Evaluation");
    console.log("4. View History");
    console.log("5. Clear History");
    console.log("6. Exit");
    console.log("==================");
  }

  // Run CLI interface
  runCLI() {
    console.log("Welcome to the Calculator App!");

    while (true) {
      this.displayMenu();
      const choice = readlineSync.question("Choose an option (1-6): ");

      try {
        switch (choice) {
          case "1":
            this.basicOperations();
            break;
          case "2":
            this.advancedOperations();
            break;
          case "3":
            this.expressionEvaluation();
            break;
          case "4":
            this.showHistory();
            break;
          case "5":
            this.clearHistory();
            console.log("History cleared!");
            break;
          case "6":
            console.log("Thank you for using Calculator App! 👋");
            return;
          default:
            console.log("Invalid choice. Please try again.");
        }
      } catch (error) {
        console.log(`Error: ${error.message}`);
      }
    }
  }

  basicOperations() {
    console.log("\n📊 Basic Operations");
    const a = parseFloat(readlineSync.question("Enter first number: "));
    const operation = readlineSync.question("Enter operation (+, -, *, /): ");
    const b = parseFloat(readlineSync.question("Enter second number: "));

    let result;
    switch (operation) {
      case "+":
        result = this.add(a, b);
        break;
      case "-":
        result = this.subtract(a, b);
        break;
      case "*":
        result = this.multiply(a, b);
        break;
      case "/":
        result = this.divide(a, b);
        break;
      default:
        throw new Error("Invalid operation");
    }

    console.log(`Result: ${a} ${operation} ${b} = ${result}`);
    this.history.push({
      expression: `${a} ${operation} ${b}`,
      result: result,
      timestamp: new Date().toISOString(),
    });
  }

  advancedOperations() {
    console.log("\n🔬 Advanced Operations");
    console.log(
      "Available functions: power, sqrt, sin, cos, tan, log, log10, factorial"
    );
    const func = readlineSync.question("Enter function name: ").toLowerCase();

    let result;
    switch (func) {
      case "power":
        const base = parseFloat(readlineSync.question("Enter base: "));
        const exp = parseFloat(readlineSync.question("Enter exponent: "));
        result = this.power(base, exp);
        console.log(`Result: ${base}^${exp} = ${result}`);
        break;
      case "sqrt":
        const sqrtNum = parseFloat(readlineSync.question("Enter number: "));
        result = this.sqrt(sqrtNum);
        console.log(`Result: √${sqrtNum} = ${result}`);
        break;
      case "sin":
      case "cos":
      case "tan":
        const angle = parseFloat(
          readlineSync.question("Enter angle (in radians): ")
        );
        result = this[func](angle);
        console.log(`Result: ${func}(${angle}) = ${result}`);
        break;
      case "log":
        const logNum = parseFloat(readlineSync.question("Enter number: "));
        result = this.log(logNum);
        console.log(`Result: ln(${logNum}) = ${result}`);
        break;
      case "log10":
        const log10Num = parseFloat(readlineSync.question("Enter number: "));
        result = this.log10(log10Num);
        console.log(`Result: log₁₀(${log10Num}) = ${result}`);
        break;
      case "factorial":
        const factNum = parseInt(readlineSync.question("Enter integer: "));
        result = this.factorial(factNum);
        console.log(`Result: ${factNum}! = ${result}`);
        break;
      default:
        throw new Error("Unknown function");
    }

    this.history.push({
      expression: func,
      result: result,
      timestamp: new Date().toISOString(),
    });
  }

  expressionEvaluation() {
    console.log("\n🧮 Expression Evaluation");
    console.log(
      "Supported: +, -, *, /, ^, sqrt(), sin(), cos(), tan(), log(), pi, e"
    );
    console.log("Example: sqrt(16) + sin(pi/2) * 3^2");

    const expression = readlineSync.question("Enter expression: ");
    const result = this.evaluate(expression);
    console.log(`Result: ${expression} = ${result}`);
  }

  showHistory() {
    console.log("\n📜 Calculation History");
    if (this.history.length === 0) {
      console.log("No calculations yet.");
      return;
    }

    this.history.forEach((calc, index) => {
      console.log(
        `${index + 1}. ${calc.expression} = ${calc.result} (${new Date(
          calc.timestamp
        ).toLocaleString()})`
      );
    });
  }
}

// Run the calculator if this file is executed directly
if (require.main === module) {
  const calc = new Calculator();
  calc.runCLI();
}

module.exports = Calculator;
