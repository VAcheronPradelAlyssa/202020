// Injecte un overlay visuel sur la page
function show202020Overlay() {
  if (document.getElementById('twenty2020-overlay')) return;
  const overlay = document.createElement('div');
  overlay.id = 'twenty2020-overlay';
  overlay.innerHTML = `
    <div class="twenty2020-modal">
      <h1>20-20-20 !</h1>
      <p>Regardez à 20 mètres pendant 20 secondes.</p>
      <button id="twenty2020-close">OK</button>
    </div>
  `;
  document.body.appendChild(overlay);
  document.getElementById('twenty2020-close').onclick = () => overlay.remove();
}

chrome.runtime.onMessage.addListener((msg) => {
  if (msg.type === 'SHOW_OVERLAY') {
    show202020Overlay();
  }
  if (msg.type === 'PLAY_SOUND') {
    const audio = document.createElement('audio');
    audio.src = chrome.runtime.getURL('alarm.mp3');
    audio.autoplay = true;
    audio.onended = () => audio.remove();
    document.body.appendChild(audio);
  }
});
