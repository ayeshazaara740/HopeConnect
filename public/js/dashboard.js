document.addEventListener('DOMContentLoaded', async () => {
  const ctx = document.querySelector('#donationChart');
  if (ctx && window.Chart) {
    const response = await fetch('/api/donations');
    const donations = await response.json();
    const labels = donations.slice(0, 6).map((_, index) => `Week ${index + 1}`).reverse();
    const values = donations.slice(0, 6).map((donation) => donation.amount).reverse();

    new Chart(ctx, {
      type: 'line',
      data: {
        labels,
        datasets: [{ label: 'Donations', data: values, borderColor: '#2dd4bf', backgroundColor: 'rgba(45,212,191,0.2)' }]
      },
      options: { responsive: true, plugins: { legend: { display: false } } }
    });
  }
});
