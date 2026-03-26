function addExpense() {
    let expenseName = document.getElementById("userExpense").value.trim();
    let amount = document.getElementById("userAmount").value.trim();
    let date = document.getElementById("userDate").value;
    let desc = document.getElementById("userDesc").value.trim();

    if (expenseName === "" || amount === "" || date === "" || desc === "") {
        alert("Please fill all fields");
        return;
    }

    let expense = {
        type: "expense",
        name: expenseName,
        amount: amount,
        date: date,
        description: desc
    };

    let expenseKey = expenseName + "_" + date;

    localStorage.setItem(expenseKey, JSON.stringify(expense));

    alert("Expense Added Successfully!");
}


function displayExpenses() {
    let container = document.getElementById("expenseContainer");
    container.innerHTML = "";

    for (let i=0; i<localStorage.length; i++) {
        let key= localStorage.key(i);
        let data= JSON.parse(localStorage.getItem(key));

        if (data && data.type === "expense") {
            container.innerHTML += `
                <div class="card">
                    <h3>${data.name}</h3>
                    <p>Amount: ₹${data.amount}</p>
                    <p>Date: ${data.date}</p>
                    <p>Description: ${data.description}</p>
                </div>
            `;
        }
    }
}