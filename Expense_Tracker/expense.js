
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

export function getExpenses() {
    return expenses;
}

export function addExpense(description, amount, category) {
    const expense = {
        id: Date.now(),
        description,
        amount,
        category
    };

    expenses.push(expense);
    saveExpenses();
}

export function deleteExpense(id) {
    expenses = expenses.filter(expense => expense.id !== id);
    saveExpenses();
}

export function saveExpenses() {
    localStorage.setItem("expenses", JSON.stringify(expenses));
}

export function getTotal(list = expenses) {
    return list.reduce((sum, expense) => sum + expense.amount, 0);
}
