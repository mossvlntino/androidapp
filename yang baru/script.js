// script.js
function switchTab(tab) {
  const scannerTab = document.getElementById('tabScanner');
  const historyTab = document.getElementById('tabHistory');
  const underline = document.getElementById('tabUnderline');

  const scannerView = document.getElementById('scannerView');
  const historyView = document.getElementById('historyView');

  if (tab === 'scanner') {
    scannerTab.classList.add('active');
    historyTab.classList.remove('active');
    scannerView.classList.remove('hidden');
    historyView.classList.add('hidden');
    underline.style.transform = 'translateX(0)';
  } else {
    scannerTab.classList.remove('active');
    historyTab.classList.add('active');
    scannerView.classList.add('hidden');
    historyView.classList.remove('hidden');
    underline.style.transform = 'translateX(100%)';
  }
}

function showSuccessPopup() {
  document.getElementById('popup').classList.remove('hidden');
  const historyList = document.getElementById('historyList');
  const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const entry = document.createElement('div');
  entry.innerText = `${historyList.children.length + 1}. https://apakkk.com/apagitu - ${timestamp}`;
  historyList.prepend(entry);
}

function hidePopup() {
  document.getElementById('popup').classList.add('hidden');
}
