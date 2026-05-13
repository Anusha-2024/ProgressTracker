function saveProgress() {
  const company = document.getElementById("company").value;
  const problems = document.getElementById("problems").value;
  const notes = document.getElementById("notes").value;

  const data = {
    company,
    problems,
    notes,
    date: new Date().toLocaleDateString()
  };

  localStorage.setItem("placementTracker", JSON.stringify(data));

  displayProgress();
}

function displayProgress() {
  const saved = JSON.parse(
    localStorage.getItem("placementTracker")
  );

  if (!saved) return;

  document.getElementById("progressBox").innerHTML = `
    <h2>Latest Progress</h2>

    <p><strong>Date:</strong> ${saved.date}</p>

    <p><strong>Company:</strong> ${saved.company}</p>

    <p><strong>Problems Solved:</strong> ${saved.problems}</p>

    <p><strong>Notes:</strong> ${saved.notes}</p>
  `;
}

window.onload = displayProgress;