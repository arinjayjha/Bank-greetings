# Backend-Frontend Testing

## Bank Greeting Component (Basic RTL Queries)

### 🎯 Objective
Learn the basics of **React Testing Library (RTL)** by writing tests for a simple React component.

---

## 📌 Task
Create a React component called `<BankGreeting />` that:

1. Displays the greeting message:
   ```
   Welcome to XYZ Bank
   ```
2. Contains a button:
   ```
   Show Offers
   ```
   - When clicked → shows the message:
     ```
     Your loan offers are available!
     ```
3. (Bonus) Add another button:
   ```
   Hide Offers
   ```
   - When clicked → hides the offers message.

---

## ✅ Requirements (Tests)

Write tests using **React Testing Library** to ensure:

- `getByText` verifies the greeting **"Welcome to XYZ Bank"** is rendered.
- `queryByText` confirms **"Your loan offers are available!"** is **not visible initially**.
- Simulate a button click (`fireEvent` or `userEvent`) → verify that the offers text appears.
- (Bonus) Test that clicking **"Hide Offers"** removes the offers text again.

---

## 🗂️ Project Structure

```
bank-greeting/
│── src/
│   ├── components/
│   │   └── BankGreeting.jsx
│   ├── __tests__/
│   │   └── BankGreeting.test.js
│   └── index.js
│── package.json
│── README.md
```

---

## ⚙️ Setup Instructions

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/bank-greeting.git
   cd bank-greeting
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run tests:
   ```bash
   npm test
   ```

---

## 🚀 Bonus
- Try replacing `fireEvent` with [`userEvent`](https://testing-library.com/docs/user-event/intro/) for more realistic interactions.
- Add styling or animations for better UI feedback.

---

## 📖 Learning Outcome
- Understand **basic queries** in RTL (`getByText`, `queryByText`).
- Learn how to test **conditional rendering** in React.
- Practice **simulating user interactions** with `fireEvent` / `userEvent`.

---
