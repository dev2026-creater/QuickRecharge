
// ======================================
// QUICKRECHARGE - COMPLETE JAVASCRIPT
// ======================================

let rechargeDetails = {};
let selectedAmount = 0;

// ======================================
// 1. RECHARGE FORM
// ======================================

const rechargeForm = document.getElementById("rechargeForm");

rechargeForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const mobile = document.getElementById("mobile").value.trim();
    const operator = document.getElementById("operator").value;
    const circle = document.getElementById("circle").value;

    if (!/^[6-9][0-9]{9}$/.test(mobile)) {
        alert("Please enter a valid 10-digit mobile number.");
        return;
    }

    if (!operator || !circle) {
        alert("Please select operator and circle.");
        return;
    }

    rechargeDetails = {
        mobile: mobile,
        operator: operator,
        circle: circle
    };

    alert("Recharge details submitted successfully!");

    document.getElementById("plans").scrollIntoView({
        behavior: "smooth"
    });

});


// ======================================
// 2. SELECT RECHARGE PLAN
// ======================================

function selectPlan(amount) {

    if (!rechargeDetails.mobile) {
        alert("Please enter your mobile details first.");
        return;
    }

    selectedAmount = amount;

    document.getElementById("paymentSection")?.remove();
    document.getElementById("receiptSection")?.remove();
    document.getElementById("historySection")?.remove();

    const payment = document.createElement("section");

    payment.id = "paymentSection";

    payment.innerHTML = `
        <h2>Payment Details</h2>

        <p>Mobile Number: ${rechargeDetails.mobile}</p>
        <p>Operator: ${rechargeDetails.operator}</p>
        <p>Circle: ${rechargeDetails.circle}</p>
        <h3>Recharge Amount: ₹${amount}</h3>

        <h3>Select Payment Method</h3>

        <select id="paymentMethod">
            <option value="">Choose Payment Method</option>
            <option value="UPI">UPI</option>
            <option value="Card">Debit / Credit Card</option>
            <option value="Wallet">Wallet</option>
        </select>

        <br><br>

        <button onclick="makePayment()">
            Pay ₹${amount}
        </button>
    `;

    document.getElementById("plans").after(payment);

    payment.scrollIntoView({
        behavior: "smooth"
    });

}


// ======================================
// 3. DEMO PAYMENT
// ======================================

function makePayment() {

    const method = document.getElementById("paymentMethod").value;

    if (!method) {
        alert("Please select a payment method.");
        return;
    }

    const transaction = {

        id: "QR" + Date.now(),

        mobile: rechargeDetails.mobile,

        operator: rechargeDetails.operator,

        circle: rechargeDetails.circle,

        amount: selectedAmount,

        payment: method,

        date: new Date().toLocaleString(),

        status: "Successful"

    };

    // Save transaction
    let history = JSON.parse(
        localStorage.getItem("rechargeHistory") || "[]"
    );

    history.push(transaction);

    localStorage.setItem(
        "rechargeHistory",
        JSON.stringify(history)
    );

    // Show receipt
    showReceipt(transaction);

}


// ======================================
// 4. SUCCESS RECEIPT
// ======================================

function showReceipt(transaction) {

    document.getElementById("receiptSection")?.remove();
    document.getElementById("historySection")?.remove();

    const receipt = document.createElement("section");

    receipt.id = "receiptSection";

    receipt.innerHTML = `
        <h2>Recharge Successful!</h2>

        <h3>QUICKRECHARGE RECEIPT</h3>

        <p>Transaction ID: ${transaction.id}</p>

        <p>Mobile Number: ${transaction.mobile}</p>

        <p>Operator: ${transaction.operator}</p>

        <p>Circle: ${transaction.circle}</p>

        <p>Amount: ₹${transaction.amount}</p>

        <p>Payment Method: ${transaction.payment}</p>

        <p>Date: ${transaction.date}</p>

        <p>Status: ${transaction.status}</p>

        <button onclick="showHistory()">
            View Recharge History
        </button>

        <button onclick="window.print()">
            Print Receipt
        </button>
    `;

    document.getElementById("paymentSection").after(receipt);

    receipt.scrollIntoView({
        behavior: "smooth"
    });

}


// ======================================
// 5. RECHARGE HISTORY
// ======================================

function showHistory() {

    const history = JSON.parse(
        localStorage.getItem("rechargeHistory") || "[]"
    );

    document.getElementById("receiptSection")?.remove();
    document.getElementById("historySection")?.remove();

    const section = document.createElement("section");

    section.id = "historySection";

    let output = `
        <h2>Recharge History</h2>
    `;

    if (history.length === 0) {

        output += "<p>No transactions found.</p>";

    } else {

        history.slice().reverse().forEach(function(item) {

            output += `
                <div>
                    <hr>

                    <h3>Recharge Details</h3>

                    <p>Transaction ID: ${item.id}</p>

                    <p>Mobile: ${item.mobile}</p>

                    <p>Operator: ${item.operator}</p>

                    <p>Amount: ₹${item.amount}</p>

                    <p>Payment: ${item.payment}</p>

                    <p>Date: ${item.date}</p>

                    <p>Status: ${item.status}</p>

                </div>
            `;

        });

    }

    section.innerHTML = output;

    document.getElementById("plans").after(section);

    section.scrollIntoView({
        behavior: "smooth"
    });

}


// ======================================
// 6. LOGIN AND SIGNUP
// ======================================

function showLogin() {

    const signup = confirm(
        "Welcome to QuickRecharge!\n\n" +
        "OK = Create Account\n" +
        "Cancel = Login"
    );

    const email = prompt("Enter your email:");

    if (!email) {
        return;
    }

    const password = prompt("Enter your password:");

    if (!password) {
        return;
    }

    let users = JSON.parse(
        localStorage.getItem("quickUsers") || "[]"
    );

    if (signup) {

        const exists = users.find(
            user => user.email.toLowerCase() === email.toLowerCase()
        );

        if (exists) {

            alert("Account already exists!");

            return;

        }

        users.push({
            email: email,
            password: password
        });

        localStorage.setItem(
            "quickUsers",
            JSON.stringify(users)
        );

        localStorage.setItem("quickUser", email);

        alert("Account created successfully!");

    } else {

        const user = users.find(
            user =>
                user.email.toLowerCase() === email.toLowerCase() &&
                user.password === password
        );

        if (!user) {

            alert("Invalid email or password!");

            return;

        }

        localStorage.setItem("quickUser", email);

        alert("Login successful!");

    }

    updateLoginButton();

}


// ======================================
// 7. LOGOUT
// ======================================

function logoutUser() {

    localStorage.removeItem("quickUser");

    alert("You have logged out successfully!");

    updateLoginButton();

}


// ======================================
// 8. UPDATE LOGIN BUTTON
// ======================================

function updateLoginButton() {

    const button = document.querySelector(
        'button[onclick="showLogin()"]'
    );

    const currentUser = localStorage.getItem("quickUser");

    if (button) {

        button.textContent = currentUser ? "Logout" : "Login";

        button.onclick = currentUser
            ? logoutUser
            : showLogin;

    }

}


// ======================================
// 9. INITIALIZE WEBSITE
// ======================================

updateLoginButton();

console.log("QuickRecharge website loaded successfully!");
