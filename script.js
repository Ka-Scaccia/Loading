// JavaScript (per aggiornare la barra)
function updateProgress(percentage) {
  const progressBar = document.getElementById('progressBar');
  const progressText = document.getElementById('progressText');
  progressBar.style.width = percentage + '%';
  progressText.textContent = percentage + '%';
}

// Esempio: aggiorna dopo 2 secondi a 50%, poi a 100%
setTimeout(() => updateProgress(50), 2000);
setTimeout(() => updateProgress(100), 4000);
