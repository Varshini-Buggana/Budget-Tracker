// assets/js/expense.js

document.addEventListener("DOMContentLoaded", () => {
  const expenseForm = document.getElementById("expenseForm");
  const expenseList = document.getElementById("expenseList");
  const totalExpenseEl = document.getElementById("totalExpense");

  let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

  function saveExpenses() {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }

  function updateTotal() {
    const total = expenses.reduce((sum, exp) => sum + exp.amount, 0);
    totalExpenseEl.textContent = total.toFixed(2);
  }

  function renderExpenses() {
    expenseList.innerHTML = "";
    expenses.forEach((expense, index) => {
      const li = document.createElement("li");
      li.innerHTML = `
        ${expense.description}: ₹${expense.amount.toFixed(2)}
        <button onclick="deleteExpense(${index})">❌</button>
      `;
      expenseList.appendChild(li);
    });
    updateTotal();
  }

  window.deleteExpense = function(index) {
    expenses.splice(index, 1);
    saveExpenses();
    renderExpenses();
  };

  expenseForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const description = document.getElementById("expenseDescription").value;
    const amount = parseFloat(document.getElementById("expenseAmount").value);
    if (description && amount > 0) {
      expenses.push({ description, amount });
      saveExpenses();
      renderExpenses();
      expenseForm.reset();
    }
  });

  renderExpenses();
});
