// Service worker : gère le timer et les alarmes
let alarmActive = true;

chrome.runtime.onInstalled.addListener(() => {
  chrome.alarms.create('202020-timer', { delayInMinutes: 1, periodInMinutes: 1 });
  chrome.storage.sync.set({ alarmActive: true });
});

chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === '202020-timer') {
    chrome.storage.sync.get('alarmActive', ({ alarmActive }) => {
      if (alarmActive) {
        chrome.runtime.sendMessage({ type: 'PLAY_SOUND' });
      }
    });
    chrome.tabs.query({}, (tabs) => {
      for (const tab of tabs) {
        chrome.scripting.executeScript({
          target: { tabId: tab.id },
          files: ['content.js']
        });
      }
    });
  }
});

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.type === 'TOGGLE_ALARM') {
    chrome.storage.sync.set({ alarmActive: msg.value });
    sendResponse({ success: true });
  }
  if (msg.type === 'RESET_TIMER') {
    chrome.alarms.clear('202020-timer', () => {
      chrome.alarms.create('202020-timer', { delayInMinutes: 1, periodInMinutes: 1 });
      sendResponse({ success: true });
    });
    return true;
  }
});
