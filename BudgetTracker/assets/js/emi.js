// assets/js/emi.js

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("emiForm");
  const resultSpan = document.getElementById("emiResult");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const P = parseFloat(document.getElementById("loanAmount").value);
    const annualRate = parseFloat(document.getElementById("interestRate").value);
    const N = parseInt(document.getElementById("loanTenure").value);

    if (P > 0 && annualRate > 0 && N > 0) {
      const r = annualRate / 12 / 100;
      const EMI = (P * r * Math.pow(1 + r, N)) / (Math.pow(1 + r, N) - 1);
      resultSpan.textContent = EMI.toFixed(2);
    } else {
      resultSpan.textContent = "0";
    }
  });
});
