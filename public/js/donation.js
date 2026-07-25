document.addEventListener('DOMContentLoaded', () => {
  const amountButtons = document.querySelectorAll('.amount-btn');
  const customAmount = document.querySelector('#customAmount');
  const donationForm = document.querySelector('#donationForm');
  const summary = document.querySelector('#donationSummary');
  const thankYouPanel = document.querySelector('#thankYouPanel');
  const categoryField = document.querySelector('#donationCategory');
  const queryCategory = new URLSearchParams(window.location.search).get('category');
  if (categoryField && queryCategory) {
    const option = [...categoryField.options].find((item) => item.value.toLowerCase() === queryCategory.toLowerCase());
    if (option) categoryField.value = option.value;
  }

  const createReceiptNumber = () => `HC-DEMO-${Date.now().toString().slice(-8)}`;
  const showReceipt = (payload) => {
    const modal = document.createElement('div');
    modal.className = 'receipt-modal';
    modal.innerHTML = `<div class="receipt-dialog" role="dialog" aria-modal="true" aria-labelledby="receiptTitle"><button class="receipt-close" aria-label="Close receipt"><i class="fa-solid fa-xmark"></i></button><div class="confetti" aria-hidden="true">✦ · ✧ · ✦ · ✧ · ✦</div><div class="thank-you-visual">❤️</div><h2 id="receiptTitle">Thank You for Supporting HopeConnect!</h2><p>Your donation has been submitted successfully.</p><p class="demo-note">This is a demo payment system created for portfolio and educational purposes only.<br>No real payment has been processed.<br>Thank you for supporting HopeConnect.</p><div class="receipt-grid"><span>Demo Receipt Number</span><strong>${payload.receipt}</strong><span>Donation Amount</span><strong>₹${payload.amount.toLocaleString()}</strong><span>Donation Category</span><strong>${payload.category}</strong><span>Current Date</span><strong>${payload.date}</strong><span>Status</span><strong class="receipt-success">Demo Payment Successful</strong></div><div class="hero-actions receipt-actions"><a class="btn btn-secondary" href="/">Back Home</a><button class="btn btn-secondary donate-again" type="button">Donate Again</button><button class="btn btn-primary download-receipt" type="button"><i class="fa-solid fa-download"></i> Download Demo Receipt</button></div></div>`;
    document.body.appendChild(modal);
    const close = () => modal.remove();
    modal.querySelector('.receipt-close').addEventListener('click', close);
    modal.addEventListener('click', (event) => { if (event.target === modal) close(); });
    modal.querySelector('.donate-again').addEventListener('click', () => { close(); donationForm.reset(); donationForm.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
    modal.querySelector('.download-receipt').addEventListener('click', () => {
      const receipt = `HopeConnect Demo Receipt\n\nReceipt: ${payload.receipt}\nDate: ${payload.date}\nCategory: ${payload.category}\nAmount: INR ${payload.amount}\nStatus: Demo Payment Successful\n\nNo real payment has been processed.`;
      const link = document.createElement('a');
      link.href = URL.createObjectURL(new Blob([receipt], { type: 'text/plain' }));
      link.download = `${payload.receipt}.txt`;
      link.click();
      URL.revokeObjectURL(link.href);
    });
  };

  const updateSummary = (value) => {
    if (summary) summary.textContent = `Selected amount: ₹${value}`;
  };

  amountButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      amountButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      if (customAmount) customAmount.value = btn.dataset.amount;
      updateSummary(btn.dataset.amount);
    });
  });

  if (donationForm) {
    donationForm.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!donationForm.checkValidity()) {
        donationForm.reportValidity();
        return;
      }
      const formData = new FormData(donationForm);
      const payload = Object.fromEntries(formData.entries());
      payload.amount = Number(payload.amount || 0);
      const amount = payload.amount || 100;
      const receipt = { receipt: createReceiptNumber(), date: new Date().toLocaleDateString('en-IN'), category: payload.category || 'General support', amount };
      updateSummary(amount);
      if (thankYouPanel) {
        thankYouPanel.style.display = 'block';
        thankYouPanel.innerHTML = `<div class="thank-you-visual">💛</div><h3>Thank you for your generosity</h3><p>Your support for HopeConnect is now on the way. We’ll share updates on how your contribution is helping real communities.</p>`;
      }
      showReceipt(receipt);
      fetch('/api/donations', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) }).catch(() => {});
    });
  }
});
