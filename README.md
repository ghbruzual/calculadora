# 🧮 Calculator Ghbruzual - Logic Engine

A professional web-based calculator built with a focus on state management, input validation, and user experience. This project demonstrates the transition from basic DOM manipulation to a robust state-machine architecture.

![Calculator Preview](./assets/calculatorGhbruzual.png)

## 🚀 Key Features

- **State Machine Logic:** Separated memory for `firstTerm`, `secondTerm`, and `activeOperator`.
- **Chained Operations:** Capability to perform continuous calculations (e.g., `5 + 5 * 2 = 20`) without pressing Enter.
- **Physical Keyboard Support:** Fully mapped keys for numbers, operators, Enter (Calculate), Backspace (Delete), and Escape (Clear).
- **Smart Validation:** - Prevents multiple decimal points per number.
  - 8-digit limit per term with "last-digit overwrite" logic.
  - Automatic "0" prefixing for operators starting from an empty state.
- **Safe Evaluation:** Uses `new Function()` constructor instead of `eval()` for better security and performance.

## 🛠️ Tech Stack

- **HTML5:** Semantic structure with ARIA labels for accessibility.
- **CSS3:** Responsive grid layout and active-state animations.
- **JavaScript (ES6+):** Event delegation, array methods (`forEach`, `find`, `includes`), and string manipulation (`slice`).

## 🧠 Logic Highlights

### Chained Operations Flow
The calculator handles the transition between terms automatically when an operator is pressed if a complete expression already exists.



### Precision Handling
To avoid floating-point errors (like `0.1 + 0.2`), the engine uses:
```javascript
parseFloat(result.toFixed(8))
