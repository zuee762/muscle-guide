document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("calorie-counter");
  const entryDropdown = document.getElementById("entry-dropdown");
  const addEntryButton = document.getElementById("add-entry");
  const output = document.getElementById("output");

  addEntryButton.addEventListener("click", () => {
    const section = document.getElementById(entryDropdown.value);
    const container = section.querySelector(".input-container");

    const div = document.createElement("div");
    div.classList.add("entry");

    div.innerHTML = `
      <input type="text" placeholder="Item name" />
      <input type="number" class="calories" placeholder="Calories" />
      <input type="number" step="0.01" class="protein" placeholder="Protein (g)" />
      <button type="button" class="remove">❌</button>
    `;

    div.querySelector(".remove").addEventListener("click", () => div.remove());

    container.appendChild(div);
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const calorieBudget = Number(document.getElementById("calorie-budget").value);
    const proteinGoal = parseFloat(document.getElementById("protein-budget").value);

    let totalCalories = 0;
    let totalProtein = 0;

    document.querySelectorAll(".calories").forEach(input => {
      totalCalories += Number(input.value) || 0;
    });

    document.querySelectorAll(".protein").forEach(input => {
      totalProtein += parseFloat(input.value) || 0;
    });

    const remainingCalories = calorieBudget - totalCalories;
    const remainingProtein = proteinGoal - totalProtein;

    output.classList.remove("hide");
    output.innerHTML = `
      <h3>Results:</h3>
      <p><strong>Calories remaining:</strong> ${remainingCalories}</p>
      <p><strong>Protein remaining:</strong> ${remainingProtein.toFixed(2)}g</p>
    `;

    // Send to backend
    const entries = [];
    document.querySelectorAll(".entry").forEach(entry => {
      const item = entry.querySelector("input[type='text']").value;
      const calories = Number(entry.querySelector(".calories").value);
      const protein = parseFloat(entry.querySelector(".protein").value);
      const section = entry.closest("fieldset").id;

      if (item && calories >= 0 && protein >= 0) {
        entries.push({ type: section, item, calories, protein });
      }
    });

    fetch("http://localhost:8080/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(entries)
    }).then(res => {
      if (res.ok) console.log("Data sent to backend");
    });
  });

  document.getElementById("clear").addEventListener("click", () => {
    document.querySelectorAll(".input-container").forEach(c => c.innerHTML = "");
    output.classList.add("hide");
    output.innerHTML = "";
    form.reset();
  });
});
