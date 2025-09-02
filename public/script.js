let currentInput = "";
let shouldResetDisplay = false;

// Display functions
function appendToDisplay(value) {
  const display = document.getElementById("display");

  if (shouldResetDisplay) {
    currentInput = "";
    shouldResetDisplay = false;
  }

  currentInput += value;
  display.value = currentInput;
}

function clearDisplay() {
  currentInput = "";
  document.getElementById("display").value = "";
  shouldResetDisplay = false;
}

function clearEntry() {
  currentInput = "";
  document.getElementById("display").value = "";
}

function deleteLast() {
  currentInput = currentInput.slice(0, -1);
  document.getElementById("display").value = currentInput;
}

// Calculator functions
async function calculate() {
  if (!currentInput) return;

  try {
    const response = await fetch("/api/calculate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ expression: currentInput }),
    });

    const data = await response.json();

    if (data.success) {
      document.getElementById("display").value = data.result;
      currentInput = data.result.toString();
      shouldResetDisplay = true;
      loadHistory();
    } else {
      showError(data.error);
    }
  } catch (error) {
    showError("Connection error. Please try again.");
  }
}

async function calculateExpression() {
  const expressionInput = document.getElementById("expressionInput");
  const resultDiv = document.getElementById("expressionResult");
  const expression = expressionInput.value.trim();

  if (!expression) {
    showErrorInElement(resultDiv, "Please enter an expression");
    return;
  }

  try {
    const response = await fetch("/api/calculate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ expression }),
    });

    const data = await response.json();

    if (data.success) {
      resultDiv.textContent = `Result: ${data.result}`;
      resultDiv.className = "result";
      loadHistory();
    } else {
      showErrorInElement(resultDiv, data.error);
    }
  } catch (error) {
    showErrorInElement(resultDiv, "Connection error. Please try again.");
  }
}

// History functions
async function loadHistory() {
  try {
    const response = await fetch("/api/history");
    const data = await response.json();

    if (data.success) {
      displayHistory(data.history);
    }
  } catch (error) {
    console.error("Error loading history:", error);
  }
}

function displayHistory(history) {
  const historyDiv = document.getElementById("history");

  if (history.length === 0) {
    historyDiv.innerHTML =
      '<p style="text-align: center; color: #666;">No calculations yet</p>';
    return;
  }

  const historyItems = history
    .slice(-10)
    .reverse()
    .map((item) => {
      const date = new Date(item.timestamp).toLocaleString();
      return `
            <div class="history-item">
                <div>
                    <span class="history-expression">${item.expression}</span>
                    <span class="history-time">${date}</span>
                </div>
                <span class="history-result">${item.result}</span>
            </div>
        `;
    })
    .join("");

  historyDiv.innerHTML = historyItems;
}

async function clearHistory() {
  try {
    const response = await fetch("/api/history", {
      method: "DELETE",
    });

    const data = await response.json();

    if (data.success) {
      loadHistory();
    }
  } catch (error) {
    console.error("Error clearing history:", error);
  }
}

// Utility functions
function showError(message) {
  document.getElementById("display").value = "Error";
  setTimeout(() => {
    clearDisplay();
  }, 2000);

  // Also show in a temporary alert
  const errorDiv = document.createElement("div");
  errorDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #e17055;
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        z-index: 1000;
        font-weight: 500;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
    `;
  errorDiv.textContent = message;
  document.body.appendChild(errorDiv);

  setTimeout(() => {
    document.body.removeChild(errorDiv);
  }, 3000);
}

function showErrorInElement(element, message) {
  element.textContent = `Error: ${message}`;
  element.className = "result error";
}

// Keyboard support
document.addEventListener("keydown", (event) => {
  const key = event.key;

  // Numbers and operators
  if (/[0-9+\-*/.()]/.test(key)) {
    event.preventDefault();
    if (key === "*") {
      appendToDisplay("*");
    } else {
      appendToDisplay(key);
    }
  }

  // Enter key
  if (key === "Enter") {
    event.preventDefault();
    calculate();
  }

  // Escape key
  if (key === "Escape") {
    event.preventDefault();
    clearDisplay();
  }

  // Backspace key
  if (key === "Backspace") {
    event.preventDefault();
    deleteLast();
  }
});

// Expression input keyboard support
document
  .getElementById("expressionInput")
  .addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      calculateExpression();
    }
  });

// Load history on page load
document.addEventListener("DOMContentLoaded", () => {
  loadHistory();

  // Add some example expressions
  const examples = [
    "sqrt(16) + 3^2",
    "sin(pi/2) * cos(0)",
    "log(e) + log10(100)",
    "(5 + 3) * 2 - 1",
  ];

  const expressionInput = document.getElementById("expressionInput");
  let exampleIndex = 0;

  expressionInput.addEventListener("focus", () => {
    if (!expressionInput.value) {
      expressionInput.placeholder = `Try: ${examples[exampleIndex]}`;
      exampleIndex = (exampleIndex + 1) % examples.length;
    }
  });
});
