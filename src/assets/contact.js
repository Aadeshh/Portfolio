const form = document.querySelector('.contact-form');
const submitButton = form.querySelector('button[type="submit"]');
const status = form.querySelector('[role="status"]');

submitButton.disabled = false;

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (submitButton.disabled) return;

  const fields = new FormData(form);
  const templateParams = {
    name: fields.get('name').trim(),
    email: fields.get('email').trim(),
    message: fields.get('message').trim(),
    to_name: 'Aadesh',
  };

  submitButton.disabled = true;
  status.removeAttribute('data-error');
  status.textContent = 'Sending message…';

  try {
    const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        service_id: 'service_wd6bifn',
        template_id: 'template_x4w4wns',
        user_id: 'Xlmgtc9_t32xop8VO',
        template_params: templateParams,
      }),
    });

    if (!response.ok) throw new Error('EmailJS rejected the request');
    form.reset();
    status.textContent = 'Thanks, your message was sent.';
  } catch {
    status.setAttribute('data-error', '');
    status.textContent = 'Couldn’t send your message. Try again or use the email link on this page.';
  } finally {
    submitButton.disabled = false;
  }
});
