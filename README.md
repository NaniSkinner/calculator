# 🧮 Calculator App

A comprehensive calculator application built with JavaScript and Node.js, featuring both command-line and web interfaces with basic and advanced mathematical operations.

## ✨ Features

### Basic Operations

- ➕ Addition
- ➖ Subtraction
- ✖️ Multiplication
- ➗ Division

### Advanced Operations

- 🔢 Power (exponentiation)
- √ Square root
- 📐 Trigonometric functions (sin, cos, tan)
- 📊 Logarithmic functions (natural log, log base 10)
- ❗ Factorial
- 🥧 Mathematical constants (π, e)

### Interfaces

- 💻 **Command Line Interface (CLI)** - Interactive terminal-based calculator
- 🌐 **Web Interface** - Modern, responsive web application
- 📚 **Expression Evaluation** - Parse and evaluate complex mathematical expressions

### Additional Features

- 📜 Calculation history
- ⌨️ Keyboard support (web interface)
- 🎨 Beautiful, modern UI design
- 📱 Responsive design for mobile devices
- 🔄 Real-time calculations
- ❌ Error handling and validation

## 🚀 Quick Start

### Prerequisites

- Node.js (version 14.0.0 or higher)
- npm (comes with Node.js)

### Installation

1. **Clone or download the project**

   ```bash
   cd Calculator
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

### Running the Applications

#### Command Line Interface

```bash
npm start
# or
node calculator.js
```

#### Web Interface

```bash
npm run web
# or
node web-calculator.js
```

Then open your browser and navigate to `http://localhost:3000`

#### Run Tests

```bash
npm test
# or
node test.js
```

## 📖 Usage Guide

### Command Line Interface

The CLI provides an interactive menu with the following options:

1. **Basic Operations** - Perform simple arithmetic calculations
2. **Advanced Operations** - Use scientific functions
3. **Expression Evaluation** - Enter complex mathematical expressions
4. **View History** - See your calculation history
5. **Clear History** - Remove all stored calculations
6. **Exit** - Close the application

#### Example CLI Session

```
🧮 Calculator App
==================
1. Basic Operations (+, -, *, /)
2. Advanced Operations (^, sqrt, sin, cos, tan, log)
3. Expression Evaluation
4. View History
5. Clear History
6. Exit
==================
Choose an option (1-6): 3

🧮 Expression Evaluation
Supported: +, -, *, /, ^, sqrt(), sin(), cos(), tan(), log(), pi, e
Example: sqrt(16) + sin(pi/2) * 3^2
Enter expression: sqrt(16) + sin(pi/2) * 3^2
Result: sqrt(16) + sin(pi/2) * 3^2 = 13
```

### Web Interface

The web interface provides:

#### Standard Calculator

- Click buttons or use keyboard input
- Basic arithmetic operations
- Clear, clear entry, and delete functions

#### Advanced Functions Panel

- Scientific functions (trigonometric, logarithmic, etc.)
- Mathematical constants
- Parentheses for complex expressions

#### Expression Calculator

- Text input for complex mathematical expressions
- Support for all advanced functions
- Real-time evaluation

#### Calculation History

- Automatic storage of all calculations
- Timestamp for each calculation
- Clear history functionality

### Supported Expression Syntax

#### Basic Operations

```javascript
2 + 3; // Addition: 5
10 - 4; // Subtraction: 6
6 * 7; // Multiplication: 42
15 / 3; // Division: 5
2 ^ 3; // Power: 8
```

#### Advanced Functions

```javascript
sqrt(16); // Square root: 4
sin(pi / 2); // Sine: 1
cos(0); // Cosine: 1
tan(pi / 4); // Tangent: 1
log(e); // Natural logarithm: 1
```

#### Complex Expressions

```javascript
(sqrt(16) + sin(pi / 2) * 3) ^
  (2(
    // Result: 13
    5 + 3
  ) *
    2 -
    1); // Result: 15
log(e) + log10(100) + sqrt(4); // Result: 5
sin(pi / 6) + cos(pi / 3) + tan(0); // Result: 1
```

#### Mathematical Constants

- `pi` - π (3.14159...)
- `e` - Euler's number (2.71828...)

## 🛠️ API Reference

### Web API Endpoints

#### Calculate Expression

```http
POST /api/calculate
Content-Type: application/json

{
  "expression": "sqrt(16) + 2"
}
```

**Response:**

```json
{
  "expression": "sqrt(16) + 2",
  "result": 6,
  "success": true
}
```

#### Basic Operations

```http
POST /api/basic
Content-Type: application/json

{
  "operation": "add",
  "a": 5,
  "b": 3
}
```

**Response:**

```json
{
  "operation": "add",
  "operands": [5, 3],
  "result": 8,
  "success": true
}
```

#### Get History

```http
GET /api/history
```

**Response:**

```json
{
  "history": [
    {
      "expression": "2 + 3",
      "result": 5,
      "timestamp": "2024-01-01T12:00:00.000Z"
    }
  ],
  "success": true
}
```

#### Clear History

```http
DELETE /api/history
```

**Response:**

```json
{
  "message": "History cleared",
  "success": true
}
```

## 🧪 Testing

The application includes comprehensive tests covering:

- Basic arithmetic operations
- Advanced mathematical functions
- Expression evaluation
- Error handling
- History functionality

Run tests with:

```bash
npm test
```

## 📁 Project Structure

```
Calculator/
├── calculator.js          # Core calculator logic and CLI interface
├── web-calculator.js      # Express.js web server
├── test.js               # Test suite
├── package.json          # Project configuration and dependencies
├── README.md             # This documentation
└── public/               # Web interface assets
    ├── index.html        # Main web page
    ├── styles.css        # CSS styling
    └── script.js         # Client-side JavaScript
```

## 🎨 Features Showcase

### Modern Web Interface

- **Responsive Design** - Works on desktop, tablet, and mobile
- **Beautiful UI** - Modern gradient design with smooth animations
- **Intuitive Controls** - Easy-to-use button layout
- **Keyboard Support** - Full keyboard navigation and shortcuts

### Advanced Mathematics

- **Scientific Functions** - Complete set of trigonometric and logarithmic functions
- **Expression Parser** - Intelligent parsing of complex mathematical expressions
- **Error Handling** - Comprehensive error checking and user-friendly messages
- **History Tracking** - Persistent calculation history with timestamps

### Developer-Friendly

- **Clean Code** - Well-structured, documented code
- **Modular Design** - Separate modules for different functionalities
- **Comprehensive Testing** - Full test suite with multiple test cases
- **API Ready** - RESTful API for integration with other applications

## 🤝 Contributing

This calculator app is designed to be easily extensible. You can:

1. Add new mathematical functions to the `Calculator` class
2. Extend the web interface with additional features
3. Improve the UI/UX design
4. Add more comprehensive error handling
5. Implement additional export/import features for calculations

## 📝 License

This project is licensed under the MIT License - see the package.json file for details.

## 🆘 Troubleshooting

### Common Issues

1. **"Cannot find module" errors**

   - Run `npm install` to install dependencies

2. **Port already in use (web interface)**

   - The web server uses port 3000 by default
   - Change the PORT environment variable: `PORT=3001 npm run web`

3. **Expression evaluation errors**

   - Check for proper parentheses matching
   - Ensure function names are spelled correctly
   - Use `pi` and `e` for mathematical constants

4. **Calculator not responding**
   - Press Ctrl+C to exit and restart
   - Check that Node.js is properly installed

### Getting Help

If you encounter any issues:

1. Check the error messages for specific guidance
2. Review the expression syntax in this documentation
3. Run the test suite to verify installation: `npm test`

---

**Enjoy calculating! 🧮✨**
