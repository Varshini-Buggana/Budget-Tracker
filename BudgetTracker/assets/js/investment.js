// assets/js/investment.js

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("investmentForm");
  const result = document.getElementById("futureValue");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const amount = parseFloat(document.getElementById("investmentAmount").value);
    const rate = parseFloat(document.getElementById("annualReturn").value);
    const years = parseFloat(document.getElementById("investmentYears").value);

    if (amount > 0 && rate > 0 && years > 0) {
      const futureValue = amount * Math.pow((1 + rate / 100), years);
      result.textContent = futureValue.toFixed(2);
    } else {
      result.textContent = "0";
    }
  });
});
