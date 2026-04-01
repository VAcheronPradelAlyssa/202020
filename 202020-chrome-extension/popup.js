// Affiche le timer restant, gère l'alarme et le reset
const timerEl = document.getElementById('timer');
const resetBtn = document.getElementById('reset');
const alarmToggle = document.getElementById('alarm-toggle');

function updateTimer() {
  chrome.alarms.get('202020-timer', (alarm) => {
    if (!alarm) {
      timerEl.textContent = '20:00';
      return;
    }
    const now = Date.now();
    const msLeft = alarm.scheduledTime - now;
    const min = Math.floor(msLeft / 60000);
    const sec = Math.floor((msLeft % 60000) / 1000);
    timerEl.textContent = `${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
  });
}

setInterval(updateTimer, 1000);
updateTimer();

resetBtn.onclick = () => {
  chrome.runtime.sendMessage({ type: 'RESET_TIMER' }, () => {
    updateTimer();
  });
};

alarmToggle.onchange = (e) => {
  chrome.runtime.sendMessage({ type: 'TOGGLE_ALARM', value: e.target.checked });
};

chrome.storage.sync.get('alarmActive', ({ alarmActive }) => {
  alarmToggle.checked = alarmActive !== false;
});
