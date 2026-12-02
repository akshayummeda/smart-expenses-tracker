const API_URL = "http://localhost:8080/api/expenses";

const expenseForm = document.getElementById("expenseForm");
const expenseTableBody = document.getElementById("expenseTableBody");

async function loadExpenses() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to load expenses");
        }

        const expenses = await response.json();

        expenseTableBody.innerHTML = "";

        let total = 0;

        expenses.forEach(expense => {
            total += Number(expense.amount);

            const row = document.createElement("tr");

            const values = [
                expense.title,
                `₹${Number(expense.amount).toFixed(2)}`,
                expense.category,
                expense.expenseDate
            ];

            values.forEach(value => {
                const cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);
            });

            const actionCell = document.createElement("td");
            const deleteButton = document.createElement("button");

            deleteButton.textContent = "Delete";
            deleteButton.className = "delete-btn";

            deleteButton.addEventListener("click", () => {
                deleteExpense(expense.id);
            });

            actionCell.appendChild(deleteButton);
            row.appendChild(actionCell);

            expenseTableBody.appendChild(row);
        });

        document.getElementById("totalAmount").textContent =
            `₹${total.toFixed(2)}`;

        document.getElementById("totalTransactions").textContent =
            expenses.length;

    } catch (error) {
        console.error("Error:", error);
        alert("Unable to load expenses. Check whether Spring Boot is running.");
    }
}

expenseForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const expense = {
        title: document.getElementById("title").value,
        amount: Number(document.getElementById("amount").value),
        category: document.getElementById("category").value,
        expenseDate: document.getElementById("expenseDate").value,
        description: document.getElementById("description").value
    };

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(expense)
        });

        if (!response.ok) {
            throw new Error("Could not add expense");
        }

        expenseForm.reset();
        await loadExpenses();

        alert("Expense added successfully!");

    } catch (error) {
        console.error("Error:", error);
        alert("Unable to add expense. Check the backend.");
    }
});

async function deleteExpense(id) {
    if (!confirm("Are you sure you want to delete this expense?")) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Could not delete expense");
        }

        await loadExpenses();

    } catch (error) {
        console.error("Error:", error);
        alert("Unable to delete expense.");
    }
}

loadExpenses();