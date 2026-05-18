importScripts('bech32.js');

const ETH_RE = /^0x[a-fA-F0-9]{40}$/;

chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: 'copy-as-inj',
    title: 'Copy as INJ address',
    contexts: ['selection'],
  });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId !== 'copy-as-inj') return;

  const selected = (info.selectionText || '').trim();

  if (!ETH_RE.test(selected)) {
    chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: showToast,
      args: ['Not a valid ETH address', true],
    });
    return;
  }

  const injAddr = self.ethToInj(selected);

  chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: copyAndToast,
    args: [injAddr],
  });
});

// Injected into the page to write clipboard and show confirmation toast.
function copyAndToast(text) {
  navigator.clipboard.writeText(text).then(() => {
    showToast('Copied: ' + text);
  }).catch(() => {
    // Fallback for pages that block clipboard API
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.cssText = 'position:fixed;top:-9999px;left:-9999px';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    showToast('Copied: ' + text);
  });
}

function showToast(msg, isError = false) {
  const existing = document.getElementById('__inj_toast__');
  if (existing) existing.remove();

  const el = document.createElement('div');
  el.id = '__inj_toast__';
  el.textContent = msg;
  el.style.cssText = [
    'position:fixed',
    'bottom:24px',
    'right:24px',
    'z-index:2147483647',
    'padding:10px 16px',
    'border-radius:8px',
    'font:13px/1.4 monospace',
    'color:#fff',
    'max-width:420px',
    'word-break:break-all',
    'box-shadow:0 4px 12px rgba(0,0,0,.3)',
    `background:${isError ? '#c0392b' : '#1a1a2e'}`,
    'transition:opacity .3s',
  ].join(';');

  document.body.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    setTimeout(() => el.remove(), 300);
  }, 3000);
}
