if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("service-worker.js")
      .then(reg => console.log("Service Worker Registered"))
      .catch(err => console.log("Service Worker Failed:", err));
  });
}


const capitalContainer = document.getElementById("capitalContainer");
const todayDate = document.getElementById("todayDate");
const quoteText = document.getElementById("quoteText");

const STORAGE_KEY = "disciplineCapitals";
const DATE_KEY = "lastActiveDate";

todayDate.innerText = new Date().toDateString();
quoteText.innerText = getDailyQuote();

let capitals = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
const today = new Date().toDateString();

// Reset daily tasks at new day
if (localStorage.getItem(DATE_KEY) !== today) {
  capitals.forEach(c => c.done = false);
  localStorage.setItem(DATE_KEY, today);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(capitals));
}

renderCapitals();

function renderCapitals() {
  capitalContainer.innerHTML = "";

  capitals.forEach((cap, index) => {
    const div = document.createElement("div");
    div.className = "capital " + (cap.done ? "done" : "pending");

    div.innerHTML = `
      <p><strong>Capital:</strong> ZMW ${cap.amount}</p>
      <p><strong>Odds:</strong> ${cap.odds}</p>

      ${
        cap.done
          ? `
            <p>✅ Won today</p>
            <p><strong>Balance:</strong> ZMW ${cap.amount}</p>
          `
          : `
            <p><strong>Today's Task:</strong> Bet ZMW ${cap.amount}</p>
            <button onclick="markDone(${index})">✔ I WON</button>
          `
      }
    `;

    capitalContainer.appendChild(div);
  });
}

function markDone(index) {
  // multiply ONCE only
  capitals[index].amount = Number(
    (capitals[index].amount * capitals[index].odds).toFixed(2)
  );
  capitals[index].done = true;

  localStorage.setItem(STORAGE_KEY, JSON.stringify(capitals));
  alert(getDailyQuote());
  renderCapitals();
}

function showAddCapital() {
  document.getElementById("addCapitalForm").classList.remove("hidden");
}

function hideAddCapital() {
  document.getElementById("addCapitalForm").classList.add("hidden");
}

function addCapital() {
  const amount = Number(document.getElementById("capitalAmount").value);
  const odds = Number(document.getElementById("capitalOdds").value);

  if (!amount || !odds) {
    alert("Enter valid capital and odds");
    return;
  }

  capitals.push({
    amount: amount,
    odds: odds,
    done: false
  });

  localStorage.setItem(STORAGE_KEY, JSON.stringify(capitals));
  hideAddCapital();
  renderCapitals();
}
