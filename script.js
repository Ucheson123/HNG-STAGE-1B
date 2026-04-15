const timeElement = document.querySelector('[data-testid="test-user-time"]');

function updateEpochTime() {
  const currentEpochTime = Date.now();
  timeElement.textContent = currentEpochTime;
}
updateEpochTime();

setInterval(updateEpochTime, 1000);
