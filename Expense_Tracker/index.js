
import {
    getExpenses,
    addExpense,
    deleteExpense,
    getTotal
} from "./expense.js";

const form = document.querySelector("#expenseForm");
const description = document.querySelector("#description");
const amount = document.querySelector("#amount");
const category = document.querySelector("#category");
const filter = document.querySelector("#filter");
const list = document.querySelector("#expenseList");
const total = document.querySelector("#total");

// Display expenses
function displayExpenses() {
    list.innerHTML = "";

    const selected = filter.value;

    const expenses = getExpenses().filter(expense =>
        selected === "All" || expense.category === selected
    );

    expenses.forEach(expense => {
        const li = document.createElement("li");

        li.textContent =
            `${expense.description} - ₹${expense.amount} (${expense.category}) `;

        const button = document.createElement("button");
        button.textContent = "Delete";
        button.className = "delete";

        button.addEventListener("click", () => {
            deleteExpense(expense.id);
            displayExpenses();
        });

        li.appendChild(button);
        list.appendChild(li);
    });

    total.textContent = getTotal(expenses).toFixed(2);
}

// Add expense
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const desc = description.value.trim();
    const amt = Number(amount.value);

    if (desc === "" || amount.value.trim() === "" || amt <= 0) {
        alert("Enter a valid description and amount!");
        return;
    }

    addExpense(desc, amt, category.value);

    form.reset();
    displayExpenses();
});

// Filter expenses
filter.addEventListener("change", displayExpenses);

// Show saved expenses when page loads
displayExpenses();
