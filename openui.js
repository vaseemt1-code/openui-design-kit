'use strict';
// Enhances the demo. The CSS components can be used independently.
const themeButton = document.querySelector('#theme-toggle');
const systemTheme = matchMedia('(prefers-color-scheme: dark)');
const storageKey = 'openui-theme';
let preference = null;
try {
  const stored = localStorage.getItem(storageKey);
  if (stored === 'light' || stored === 'dark') preference = stored;
} catch { /* Storage may be disabled or unavailable on file URLs. */ }
function updateTheme() {
  const dark = (preference || (systemTheme.matches ? 'dark' : 'light')) === 'dark';
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  themeButton?.setAttribute('aria-pressed', String(dark));
}
updateTheme();
themeButton?.addEventListener('click', () => {
  preference = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem(storageKey, preference); } catch { /* Session theme still works. */ }
  updateTheme();
});
systemTheme.addEventListener('change', () => { if (!preference) updateTheme(); });

const buttonStatus = document.querySelector('#button-status');
document.querySelectorAll('[data-demo-action]').forEach(button => {
  button.addEventListener('click', () => {
    buttonStatus.textContent = button.dataset.demoAction + ' button activated.';
  });
});
const form = document.querySelector('#example-form');
if (form) {
  const email = form.querySelector('#email');
  const error = form.querySelector('#email-error');
  const status = form.querySelector('#form-status');
  function validate() {
    const message = email.validity.valueMissing ? 'Enter your email address.' :
      email.validity.typeMismatch ? 'Enter a valid email address.' : '';
    error.textContent = message;
    error.hidden = !message;
    if (message) email.setAttribute('aria-invalid','true');
    else email.removeAttribute('aria-invalid');
    return !message;
  }
  email.addEventListener('input', () => {
    status.textContent = '';
    if (email.hasAttribute('aria-invalid')) validate();
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    status.textContent = '';
    if (!validate()) { email.focus(); return; }
    status.textContent = 'Form is valid. Nothing was sent.';
  });
}
const dialog = document.querySelector('#example-dialog');
const openDialog = document.querySelector('#open-dialog');
if (dialog && openDialog) {
  openDialog.addEventListener('click', () => {
    dialog.returnValue = '';
    dialog.showModal();
  });
  dialog.addEventListener('close', () => {
    document.querySelector('#dialog-status').textContent =
      dialog.returnValue === 'confirmed' ? 'Confirmed.' : 'Dialog dismissed.';
    openDialog.focus();
  });
}
