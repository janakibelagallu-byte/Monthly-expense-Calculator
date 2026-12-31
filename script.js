
const expenseName = document.getElementById("expenseName");
const expenseAmount = document.getElementById("expenseAmount");
const expenseCategory = document.getElementById("expenseCategory");
const addExpenseBtn = document.getElementById("addExpenseBtn");
const expenseList = document.getElementById("expenseList");
const totalDisplay = document.getElementById("total");

// Load saved expenses
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

// Display expenses
function displayExpenses() {

    expenseList.innerHTML = "";

    let total = 0;

    expenses.forEach(function(expense, index) {

        total += expense.amount;

        const li = document.createElement("li");

        const details = document.createElement("span");
        details.textContent =
            expense.name + " (" + expense.category + ") - ₹" + expense.amount;

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";

        deleteBtn.addEventListener("click", function() {
            expenses.splice(index, 1);
            saveExpenses();
            displayExpenses();
        });

        li.appendChild(details);
        li.appendChild(deleteBtn);

        expenseList.appendChild(li);
    });

    totalDisplay.textContent = total;
}

// Save expenses
function saveExpenses() {
    localStorage.setItem("expenses", JSON.stringify(expenses));
}

// Add expense
addExpenseBtn.addEventListener("click", function() {

    const name = expenseName.value.trim();
    const amount = Number(expenseAmount.value);
    const category = expenseCategory.value;

    if (name === "" || expenseAmount.value === "" ||
        !Number.isFinite(amount) || amount <= 0 ||
        category === "") {

        alert("Please enter valid expense details!");
        return;
    }

    const expense = {
        name: name,
        amount: amount,
        category: category
    };

    expenses.push(expense);

    saveExpenses();
    displayExpenses();

    expenseName.value = "";
    expenseAmount.value = "";
    expenseCategory.value = "";
});

// Show saved expenses when website opens
displayExpenses();
