// assets/js/financial.js

document.addEventListener("DOMContentLoaded", () => {
  const summaryIncome = document.getElementById("summaryIncome");
  const summaryExpenses = document.getElementById("summaryExpenses");
  const summaryBalance = document.getElementById("summaryBalance");
  const suggestionText = document.getElementById("suggestionText");

  const transactions = JSON.parse(localStorage.getItem("transactions")) || [];
  const expenses = JSON.parse(localStorage.getItem("expenses")) || [];

  const totalIncome = transactions
    .filter(t => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalBudgetExpenses = transactions
    .filter(t => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExtraExpenses = expenses
    .reduce((sum, e) => sum + e.amount, 0);

  const totalExpenses = totalBudgetExpenses + totalExtraExpenses;

  const balance = totalIncome - totalExpenses;

  summaryIncome.textContent = totalIncome.toFixed(2);
  summaryExpenses.textContent = totalExpenses.toFixed(2);
  summaryBalance.textContent = balance.toFixed(2);

  if (balance > 5000) {
    suggestionText.textContent = "You're doing great! Consider investing in mutual funds or SIPs.";
  } else if (balance > 0) {
    suggestionText.textContent = "Try to reduce discretionary expenses and save more.";
  } else {
    suggestionText.textContent = "Warning: You're overspending! Create a strict budget plan.";
  }
});
