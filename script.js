// ===============================
// STEP 2 — Execution Context & Scope
// ===============================
console.log("App Start");

let appName = "Mini Dashboard"; // global scope

function showAppName() {
  let version = "1.0"; // function scope
  console.log(appName);
  console.log(version);
}

showAppName();

// ===============================
// STEP 3 — Data Dummy (Simulasi Database)
// ===============================
const transactions = [
  { id: 1, customer: "Andi", total: 200000, status: "paid" },
  { id: 2, customer: "Budi", total: 150000, status: "unpaid" },
  { id: 3, customer: "Citra", total: 300000, status: "paid" },
];

// ===============================
// STEP 4 — Array Method
// ===============================

// map() → tampilkan data
function renderData(data) {
  const list = document.getElementById("list");
  list.innerHTML = "";

  data.map(item => {
    const li = document.createElement("li");
    li.innerText = `${item.customer} - Rp ${item.total} - ${item.status}`;
    list.appendChild(li);
  });
}

// filter() → hanya paid
function filterPaid() {
  const paidTransactions = transactions.filter(item => item.status === "paid");
  renderData(paidTransactions);
  calculateTotal(paidTransactions);
}

// filter() → hanya unpaid
function filterUnpaid() {
  const unpaidTransactions = transactions.filter(item => item.status === "unpaid");
  renderData(unpaidTransactions);
  calculateTotal(unpaidTransactions);
}

// reduce() → hitung total omzet
function calculateTotal(data) {
  const total = data.reduce((acc, item) => acc + item.total, 0);
  document.getElementById("total").innerText = "Total: Rp " + total;
}

// ===============================
// BUTTON BASIC FLOW
// ===============================
document.getElementById("loadBtn").addEventListener("click", function() {
  renderData(transactions);
  calculateTotal(transactions);
});

document.getElementById("filterBtn").addEventListener("click", function() {
  filterPaid();
});

document.getElementById("filterUnpaidBtn").addEventListener("click", function() {
  filterUnpaid();
});

// ===============================
// STEP 5 — Callback
// ===============================
function processTransactions(callback) {
  callback(transactions);
}

processTransactions(function(data) {
  console.log("Data diterima:", data);
});

// ===============================
// STEP 6 — Promise
// ===============================
function fetchTransactions() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const success = true;

      if (success) {
        resolve(transactions);
      } else {
        reject("Gagal ambil data");
      }
    }, 2000);
  });
}

// ===============================
// STEP 7 — Async/Await
// ===============================
async function loadData() {
  try {
    const data = await fetchTransactions();
    renderData(data);
    calculateTotal(data);
  } catch (error) {
    console.log(error);
  }
}

document.getElementById("loadBtn").addEventListener("click", loadData);

// ===============================
// BONUS — Perbandingan Async
// ===============================

// Callback style
function fetchWithCallback(callback) {
  setTimeout(() => {
    callback(transactions);
  }, 2000);
}

// Promise style
fetchTransactions()
  .then(data => console.log(data))
  .catch(err => console.log(err));

// Async/Await style
async function testAsync() {
  const data = await fetchTransactions();
  console.log(data);
}
testAsync();