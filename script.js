const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
menuButton?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  menuButton.textContent = open ? '×' : '☰';
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
  if (menuButton) {
    menuButton.textContent = '☰';
    menuButton.setAttribute('aria-label', 'Open navigation');
  }
}));

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbw7Hzchs_JHKcotGxNFQYMVIMUVD9dhHm3dIXLbrb9qZFsoLGKtsOaEr4_pwNFA7Clozg/exec';
const contactForm = document.getElementById('contactForm');
const formNote = document.getElementById('formNote');
const submitButton = contactForm?.querySelector('button[type="submit"]');

contactForm?.addEventListener('submit', async event => {
  event.preventDefault();

  if (!contactForm.reportValidity()) return;

  const formData = new FormData(contactForm);
  const name = String(formData.get('name') || '').trim();
  const email = String(formData.get('email') || '').trim();
  const message = String(formData.get('message') || '').trim();

  if (!name || !email || !message) {
    formNote.textContent = 'Please complete your name, email address and message.';
    return;
  }

  // The honeypot is intentionally hidden. Real visitors should leave it empty.
  if (String(formData.get('website') || '').trim()) return;

  const originalButtonText = submitButton.innerHTML;
  submitButton.disabled = true;
  submitButton.textContent = 'Sending…';
  formNote.textContent = 'Sending your enquiry securely. Please wait…';
  formNote.classList.remove('form-error', 'form-success');

  // URL-encoded POST is a simple request, avoiding a browser CORS preflight.
  // Apps Script's doPost(e).parameter reads these named form fields.
  const payload = new URLSearchParams();
  for (const [key, value] of formData.entries()) {
    payload.append(key, String(value));
  }

  try {
    await fetch(SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors',
      redirect: 'follow',
      body: payload
    });

    // no-cors responses are opaque, so the browser cannot inspect the Apps
    // Script response. A resolved request means the POST was dispatched.
    formNote.textContent = 'Thank you! Your enquiry has been sent. I’ll be in touch soon. For an urgent response, please use the WhatsApp button.';
    formNote.classList.add('form-success');
    contactForm.reset();
  } catch (error) {
    console.error('Enquiry submission failed:', error);
    formNote.textContent = 'We could not send your enquiry. Please try again or contact Amitt directly by phone or WhatsApp.';
    formNote.classList.add('form-error');
  } finally {
    submitButton.disabled = false;
    submitButton.innerHTML = originalButtonText;
  }
});
