const alarm = document.getElementById('alarm');
const color = document.getElementById('color');
const status = document.getElementById('status');
const save = document.getElementById('save');

chrome.storage.sync.get(['alarmActive', 'overlayColor'], (data) => {
  alarm.checked = data.alarmActive !== false;
  color.value = data.overlayColor || '#38bdf8';
});

save.onclick = () => {
  chrome.storage.sync.set({
    alarmActive: alarm.checked,
    overlayColor: color.value
  }, () => {
    status.textContent = 'Options enregistrées !';
    setTimeout(() => status.textContent = '', 1500);
  });
};
