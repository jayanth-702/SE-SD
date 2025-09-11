// Customer Observer
class Customer {
  constructor(name) { this.name = name; this.notifications = []; }
  update(msg) {
    this.notifications.push(`🔔 ${this.name}: ${msg}`);
    renderNotifications();
  }
}

// Bank Account
class Account {
  constructor(balance = 0) { this.balance = balance; this.observers = []; }
  addObserver(obs) { this.observers.push(obs); }
  notify(msg) { this.observers.forEach(o => o.update(msg)); }
  deposit(amount) {
    this.balance += amount;
    this.notify(`Deposited ₹${amount}. Balance: ₹${this.balance}`);
  }
  withdraw(amount) {
    if (amount > this.balance) {
      this.notify(`Withdrawal of ₹${amount} failed! Insufficient funds.`);
      return false;
    }
    this.balance -= amount;
    this.notify(`Withdrew ₹${amount}. Balance: ₹${this.balance}`);
    return true;
  }
}

// Setup
const c1 = new Customer("Alice"), c2 = new Customer("Bob");
const savings = new Account(1000);
const fd = new Account(5000);
savings.addObserver(c1); savings.addObserver(c2);
fd.addObserver(c1);

// UI Updates
function updateUI() {
  document.getElementById("savingsBalance").innerText = "₹" + savings.balance;
  document.getElementById("fdBalance").innerText = "₹" + fd.balance;
  document.getElementById("totalAssets").innerText = "₹" + (savings.balance + fd.balance);
}
function renderNotifications() {
  document.getElementById("notificationsList").innerHTML =
    [...c1.notifications, ...c2.notifications].map(n => `<li>${n}</li>`).join("");
}
function addHistory(type, amt, details) {
  document.getElementById("historyTable").innerHTML += `<tr><td>${type}</td><td>₹${amt}</td><td>${details}</td></tr>`;
}

// Actions
function deposit(e) {
  e.preventDefault();
  const amt = parseInt(document.getElementById("depositAmount").value);
  savings.deposit(amt);
  addHistory("Deposit", amt, "Deposited to Savings");
  updateUI();
  document.getElementById("depositAmount").value = "";
}
function withdraw(e) {
  e.preventDefault();
  const amt = parseInt(document.getElementById("withdrawAmount").value);
  if (savings.withdraw(amt)) {
    addHistory("Withdraw", amt, "Withdrawn from Savings");
  }
  updateUI();
  document.getElementById("withdrawAmount").value = "";
}

updateUI(); // Initial