// popup.js
// Runs when the user clicks the Argus icon.
// For now, it just confirms the extension loaded correctly.

// Wait for the HTML to fully load before touching the DOM
document.addEventListener("DOMContentLoaded", () => {
  // Find the status text element we defined in popup.html
  const statusText = document.querySelector(".status-text");

  // Update the text to confirm the extension is alive
  // In later milestones, this will show real risk data
  if (statusText) {
    statusText.textContent = "Extension loaded";
  }
});