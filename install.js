'use strict';

const installPanel = document.querySelector('#pwa-install');
const installButton = document.querySelector('#pwa-install-button');
const installHelp = document.querySelector('#pwa-install-help');
const openSite = document.querySelector('#pwa-open-site');
const standalone = window.matchMedia('(display-mode: standalone)');
const embedded = window.top !== window.self;
const appleMobile = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
let installPrompt;

if (!standalone.matches && !navigator.standalone) {
  installPanel.hidden = false;
}

if (!embedded && window.isSecureContext && 'serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').catch(error => {
    console.warn('OSCE KFR offline setup unavailable:', error);
  });
}

window.addEventListener('beforeinstallprompt', event => {
  if (embedded || standalone.matches || navigator.standalone) return;
  event.preventDefault();
  installPrompt = event;
});
window.addEventListener('appinstalled', () => {
  installPrompt = undefined;
  installPanel.hidden = true;
});
document.querySelector('#pwa-install-later').addEventListener('click', () => {
  installPanel.hidden = true;
  document.querySelector('#osce-password').focus();
});

function showInstallHelp() {
  if (embedded) {
    installHelp.textContent = 'Buka situs langsung di Safari atau Chrome untuk memasang aplikasi.';
    openSite.href = new URL('./', window.location.href).href;
    openSite.hidden = false;
  } else if (appleMobile) {
    installHelp.textContent = 'Di Safari, pilih Bagikan → Tambahkan ke Layar Utama → aktifkan Buka sebagai App Web jika tersedia → Tambah.';
  } else if (/Android/i.test(navigator.userAgent)) {
    installHelp.textContent = 'Di Chrome, buka menu ⋮ → Tambahkan ke layar utama → Instal jika tersedia.';
  } else {
    installHelp.textContent = 'Di Chrome atau Edge, pilih ikon Instal di bilah alamat atau cari opsi instal aplikasi di menu browser.';
  }
  installHelp.hidden = false;
  installButton.setAttribute('aria-expanded', 'true');
}

installButton.addEventListener('click', async () => {
  if (!installPrompt) {
    showInstallHelp();
    return;
  }
  const prompt = installPrompt;
  installPrompt = undefined;
  installButton.disabled = true;
  try {
    const choice = await prompt.prompt();
    if (choice.outcome === 'accepted') installPanel.hidden = true;
  } catch {
    showInstallHelp();
  } finally {
    installButton.disabled = false;
  }
});
