document.querySelectorAll('.portfolio-message-form').forEach((form) => {
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const button = form.querySelector('button[type="submit"]');
    if (button.disabled) return;
    const status = form.querySelector('[role="status"]');
    status.textContent = '';
    button.disabled = true;
    try {
      const response = await fetch(form.action, {
        method: 'POST', headers: { Accept: 'application/json' },
        body: new FormData(form), signal: AbortSignal.timeout(15000)
      });
      if (!response.ok) throw new Error('Message not accepted');
      form.reset();
      status.dataset.state = 'success';
      status.textContent = form.dataset.success;
    } catch {
      status.dataset.state = 'error';
      status.textContent = form.dataset.error;
    } finally { button.disabled = false; }
  });
});