// assets/js/sip.js

document.addEventListener("DOMContentLoaded", () => {
  const sipForm = document.getElementById("sipForm");
  const sipResult = document.getElementById("sipResult");

  sipForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const monthly = parseFloat(document.getElementById("monthlyInvestment").value);
    const rate = parseFloat(document.getElementById("annualRate").value);
    const years = parseFloat(document.getElementById("investmentDuration").value);

    if (monthly > 0 && rate > 0 && years > 0) {
      const r = rate / 12 / 100;
      const n = years * 12;
      const futureValue = monthly * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
      sipResult.textContent = futureValue.toFixed(2);
    } else {
      sipResult.textContent = "0";
    }
  });
});
