const form = document.getElementById("expense-form");
const amountInput = document.getElementById("amount");
const categoryInput = document.getElementById("category");
const dateInput = document.getElementById("date");
const noteInput = document.getElementById("note");
const expenseList = document.getElementById("expense-list");
const totalEl = document.getElementById("total");

// Load expenses from localStorage
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

// Save to localStorage
function saveExpenses() {
    localStorage.setItem("expenses", JSON.stringify(expenses));
}

// Calculate total
function calculateTotal() {
    let total = 0;
    expenses.forEach(expense => {
        total += expense.amount;
    });
    totalEl.textContent = total.toFixed(2);
}

// Render expenses
function renderExpenses() {
    expenseList.innerHTML = "";

    expenses.forEach(expense => {
        const li = document.createElement("li");
        li.className = "expense-item";

        li.innerHTML = `
      <span>
        <strong>$${expense.amount.toFixed(2)}</strong> - 
        ${expense.category} 
        (${expense.date})
        ${expense.note ? "- " + expense.note : ""}
      </span>
      <button class="delete-btn">X</button>
    `;

        li.querySelector(".delete-btn").addEventListener("click", () => {
            deleteExpense(expense.id);
        });

        expenseList.appendChild(li);
    });

    calculateTotal();
}

// Add expense
form.addEventListener("submit", function (e) {
    e.preventDefault();

    const expense = {
        id: Date.now(),
        amount: Number(amountInput.value),
        category: categoryInput.value,
        date: dateInput.value,
        note: noteInput.value
    };

    expenses.push(expense);
    saveExpenses();
    renderExpenses();

    form.reset();
});

// Delete expense
function deleteExpense(id) {
    expenses = expenses.filter(expense => expense.id !== id);
    saveExpenses();
    renderExpenses();
}

// Initial render
renderExpenses();
