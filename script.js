const exprEl = document.getElementById("expr");
const resEl = document.getElementById("result");
let expression = "";

// Update screen
function updateView() {
  exprEl.textContent = expression || "0";

  try {
    // Only calculate if the expression is valid
    if (expression && /[0-9]/.test(expression)) {
      const val = eval(expression); // simple evaluation
      resEl.textContent = val;
    } else {
      resEl.textContent = "0"; // show 0 for empty or incomplete input
    }
  } catch {
    // Do nothing, just leave the result as is
    resEl.textContent = "0";
  }
}

// Handle button clicks
document.querySelectorAll("button").forEach((btn) => {
  btn.addEventListener("click", () => {
    const action = btn.dataset.action;
    const value = btn.dataset.value;

    if (action === "clear") {
      expression = "";
    } else if (action === "back") {
      expression = expression.slice(0, -1);
    } else if (action === "equals") {
      try {
        expression = String(eval(expression));
      } catch {
        expression = "";
        resEl.textContent = "0"; // reset instead of showing Error
      }
    } else if (value) {
      expression += value;
    }

    updateView();
  });
});

// Initial update
updateView();
