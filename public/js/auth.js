document.addEventListener('DOMContentLoaded', () => {
  const authForm = document.querySelector('#authForm');
  if (authForm) {
    authForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      const payload = Object.fromEntries(new FormData(authForm).entries());
      const endpoint = authForm.dataset.mode === 'register' ? '/api/auth/register' : '/api/auth/login';
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const result = await response.json();
      const status = document.querySelector('#authStatus');
      if (status) status.textContent = result.message || 'Request complete';
    });
  }
});
