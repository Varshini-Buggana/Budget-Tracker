// assets/js/budget.js

document.addEventListener('DOMContentLoaded', function () {
    const budgetForm = document.getElementById('budgetForm');
    const descriptionInput = document.getElementById('description');
    const amountInput = document.getElementById('amount');
    const typeSelect = document.getElementById('type');
    const transactionList = document.getElementById('transactionList');
    const totalIncomeEl = document.getElementById('totalIncome');
    const totalExpensesEl = document.getElementById('totalExpenses');
    const balanceEl = document.getElementById('balance');

    let transactions = JSON.parse(localStorage.getItem('transactions')) || [];

    function updateSummary() {
        const income = transactions
            .filter(t => t.type === 'income')
            .reduce((sum, t) => sum + t.amount, 0);

        const expenses = transactions
            .filter(t => t.type === 'expense')
            .reduce((sum, t) => sum + t.amount, 0);

        totalIncomeEl.textContent = income.toFixed(2);
        totalExpensesEl.textContent = expenses.toFixed(2);
        balanceEl.textContent = (income - expenses).toFixed(2);
    }

    function renderTransactions() {
        transactionList.innerHTML = '';
        transactions.forEach((t, index) => {
            const li = document.createElement('li');
            li.innerHTML = `
                ${t.description} - ₹${t.amount} (${t.type})
                <button onclick="deleteTransaction(${index})" style="float:right;">❌</button>
            `;
            transactionList.appendChild(li);
        });
    }

    window.deleteTransaction = function (index) {
        transactions.splice(index, 1);
        saveData();
        renderTransactions();
        updateSummary();
    };

    budgetForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const description = descriptionInput.value;
        const amount = parseFloat(amountInput.value);
        const type = typeSelect.value;

        if (description && !isNaN(amount)) {
            transactions.push({ description, amount, type });
            saveData();
            renderTransactions();
            updateSummary();
            budgetForm.reset();
        }
    });

    function saveData() {
        localStorage.setItem('transactions', JSON.stringify(transactions));
    }

    // Initial rendering
    renderTransactions();
    updateSummary();
});
