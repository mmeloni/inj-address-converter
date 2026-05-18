const ETH_RE = /^0x[a-fA-F0-9]{40}$/;

const input = document.getElementById('eth-input');
const output = document.getElementById('inj-output');
const copyBtn = document.getElementById('copy-btn');

let currentInj = '';

input.addEventListener('input', () => {
  const val = input.value.trim();

  if (!val) {
    output.textContent = '—';
    output.className = 'result-box placeholder';
    copyBtn.disabled = true;
    currentInj = '';
    return;
  }

  if (!ETH_RE.test(val)) {
    output.textContent = 'Invalid ETH address';
    output.className = 'result-box error';
    copyBtn.disabled = true;
    currentInj = '';
    return;
  }

  currentInj = self.ethToInj(val);
  output.textContent = currentInj;
  output.className = 'result-box';
  copyBtn.disabled = false;
});

copyBtn.addEventListener('click', () => {
  if (!currentInj) return;
  navigator.clipboard.writeText(currentInj).then(() => {
    copyBtn.textContent = 'Copied!';
    copyBtn.classList.add('copied');
    setTimeout(() => {
      copyBtn.textContent = 'Copy INJ address';
      copyBtn.classList.remove('copied');
    }, 1500);
  });
});
