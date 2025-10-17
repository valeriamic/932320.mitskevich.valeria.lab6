const leftPanel = document.getElementById("leftPanel");
const rightPanel = document.getElementById("rightPanel");

function displayLeftPanelOnly() {
  leftPanel.classList.remove("hidden");
  rightPanel.classList.add("hidden");
}

function displayBothPanels() {
  leftPanel.classList.remove("hidden");
  rightPanel.classList.remove("hidden");
}

function displayRightPanelOnly() {
  leftPanel.classList.add("hidden");
  rightPanel.classList.remove("hidden");
}