document.addEventListener('DOMContentLoaded', () => {
  const volunteerForm = document.querySelector('#volunteerForm');
  const showVolunteerSuccess = () => {
    const modal = document.createElement('div');
    modal.className = 'receipt-modal';
    modal.innerHTML = `<div class="receipt-dialog" role="dialog" aria-modal="true" aria-labelledby="volunteerTitle"><button class="receipt-close" aria-label="Close volunteer success"><i class="fa-solid fa-xmark"></i></button><div class="confetti" aria-hidden="true">✦ · ✧ · ✦ · ✧ · ✦</div><div class="thank-you-visual">🎉</div><h2 id="volunteerTitle">Congratulations!</h2><p>Thank you for joining HopeConnect as a volunteer.</p><p>Your registration has been submitted successfully.</p><p>We have received your application.</p><p>A confirmation email will be sent to your registered email address soon.</p><p>Our team will review your application and contact you shortly.</p><p>Thank you for being part of HopeConnect and helping us make a difference.</p><div class="hero-actions receipt-actions"><a class="btn btn-secondary" href="/">Back Home</a><button class="btn btn-secondary volunteer-again" type="button">Register Another Volunteer</button></div></div>`;
    document.body.appendChild(modal);
    const close = () => modal.remove();
    modal.querySelector('.receipt-close').addEventListener('click', close);
    modal.addEventListener('click', (event) => { if (event.target === modal) close(); });
    modal.querySelector('.volunteer-again').addEventListener('click', () => { close(); volunteerForm.reset(); volunteerForm.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
  };

  if (volunteerForm) {
    volunteerForm.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!volunteerForm.checkValidity()) {
        volunteerForm.reportValidity();
        return;
      }

      const status = document.querySelector('#volunteerStatus');
      if (status) {
        status.style.display = 'block';
        status.innerHTML = `<div class="thank-you-visual">✨</div><h3>Thanks for volunteering</h3><p>Your registration has been received. We will be in touch soon.</p>`;
      }
      showVolunteerSuccess();

      const formData = new FormData(volunteerForm);
      const payload = Object.fromEntries(formData.entries());
      fetch('/api/volunteers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      }).catch(() => {});
    });
  }
});
