document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("budgetForm");
    const transactionList = document.getElementById("transactionList");
    const totalIncomeEl = document.getElementById("totalIncome");
    const totalExpensesEl = document.getElementById("totalExpenses");
    const balanceEl = document.getElementById("balance");

    let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

    function saveTransactions() {
        localStorage.setItem("transactions", JSON.stringify(transactions));
    }

    function updateSummary() {
        const income = transactions
            .filter((t) => t.type === "income")
            .reduce((sum, t) => sum + t.amount, 0);
        const expenses = transactions
            .filter((t) => t.type === "expense")
            .reduce((sum, t) => sum + t.amount, 0);
        const balance = income - expenses;

        totalIncomeEl.textContent = income;
        totalExpensesEl.textContent = expenses;
        balanceEl.textContent = balance;
    }

    function renderTransactions() {
        transactionList.innerHTML = "";
        transactions.forEach((t, index) => {
            const li = document.createElement("li");
            li.textContent = `${t.description} - ₹${t.amount} (${t.type})`;
            const delBtn = document.createElement("button");
            delBtn.textContent = "❌";
            delBtn.onclick = () => {
                transactions.splice(index, 1);
                saveTransactions();
                renderTransactions();
                updateSummary();
            };
            li.appendChild(delBtn);
            transactionList.appendChild(li);
        });
    }

    let budgetChart;

function renderChart() {
    const income = transactions
        .filter(t => t.type === "income")
        .reduce((sum, t) => sum + t.amount, 0);
    const expenses = transactions
        .filter(t => t.type === "expense")
        .reduce((sum, t) => sum + t.amount, 0);

    const ctx = document.getElementById("budgetChart").getContext("2d");

    if (budgetChart) budgetChart.destroy(); // prevent duplicate chart

    budgetChart = new Chart(ctx, {
        type: "pie",
        data: {
            labels: ["Income", "Expenses"],
            datasets: [{
                data: [income, expenses],
                backgroundColor: ["#2ecc71", "#e74c3c"]
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: "bottom"
                }
            }
        }
    });
}

    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            const description = document.getElementById("description").value;
            const amount = parseFloat(document.getElementById("amount").value);
            const type = document.getElementById("type").value;

            if (!description || isNaN(amount)) return;

            transactions.push({ description, amount, type });
            saveTransactions();
            renderTransactions();
            updateSummary();
            form.reset();
        });
    }

    renderTransactions();
    updateSummary();
});
const toggleBtn = document.getElementById("darkToggle");
toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    localStorage.setItem("darkMode", document.body.classList.contains("dark-mode"));
});

window.addEventListener("DOMContentLoaded", () => {
    if (localStorage.getItem("darkMode") === "true") {
        document.body.classList.add("dark-mode");
    }
});
