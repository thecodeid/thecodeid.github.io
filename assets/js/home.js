// Homepage pricing: package tabs and the pay-as-you-go calculator.
document.addEventListener('DOMContentLoaded', function () {
  const btnPayg = document.getElementById('toggle-payg');
  const btnPrivate = document.getElementById('toggle-private');
  const btnGroup = document.getElementById('toggle-group');
  const btnFree = document.getElementById('toggle-free');
  const viewPayg = document.getElementById('view-payg');
  const viewPrivate = document.getElementById('view-private');
  const viewGroup = document.getElementById('view-group');
  const viewFree = document.getElementById('view-free');

  if (!btnPayg || !btnPrivate || !btnGroup || !btnFree || !viewPayg || !viewPrivate || !viewGroup || !viewFree) return;

  const tabs = [
    { button: btnPayg, view: viewPayg },
    { button: btnPrivate, view: viewPrivate },
    { button: btnGroup, view: viewGroup },
    { button: btnFree, view: viewFree }
  ];

  function activateTab(activeButton) {
    tabs.forEach(function (tab) {
      const active = tab.button === activeButton;
      tab.button.classList.toggle('btn-primary', active);
      tab.button.classList.toggle('shadow-sm', active);
      tab.button.classList.toggle('text-dark', !active);
      tab.button.classList.toggle('bg-transparent', !active);
      tab.view.classList.toggle('d-none', !active);
    });
  }

  btnPayg.addEventListener('click', function () { activateTab(btnPayg); });
  btnPrivate.addEventListener('click', function () { activateTab(btnPrivate); });
  btnGroup.addEventListener('click', function () { activateTab(btnGroup); });
  btnFree.addEventListener('click', function () { activateTab(btnFree); });

  activateTab(btnPrivate);

  const sliderMeetings = document.getElementById('slider-meetings');
  const sliderHours = document.getElementById('slider-hours');
  const valMeetings = document.getElementById('val-meetings');
  const valHours = document.getElementById('val-hours');
  const calcPrice = document.getElementById('calc-price');
  const calcRate = document.getElementById('calc-rate');
  const discountBadge = document.getElementById('discount-badge');
  const btnPaygWa = document.getElementById('btn-payg-wa');

  if (!sliderMeetings || !sliderHours || !valMeetings || !valHours || !calcPrice || !calcRate || !discountBadge || !btnPaygWa) return;

  function updatePrice() {
    const meetings = parseInt(sliderMeetings.value, 10);
    const hours = parseInt(sliderHours.value, 10);

    valMeetings.textContent = meetings;
    valHours.textContent = hours;

    let baseRate = 200000;
    let rate = baseRate;

    if (meetings < 5 && hours < 2) {
      rate = baseRate * 1.5 * 1.5;
    } else if (meetings < 5 || hours < 2) {
      rate = baseRate * 1.5;
    }

    const totalHours = meetings * hours;
    const totalPrice = rate * totalHours;

    calcPrice.textContent = 'Rp ' + totalPrice.toLocaleString('id-ID');
    calcRate.textContent = 'Rp ' + rate.toLocaleString('id-ID');

    const waMessage = `Halo The Code Indonesia, saya ingin ambil Custom Mentorship Quota: ${meetings} Meeting x ${hours} Jam per meeting. Total: Rp ${totalPrice.toLocaleString('id-ID')}`;
    btnPaygWa.href = `https://wa.me/6281905321234?text=${encodeURIComponent(waMessage)}`;

    if (rate <= 300000) {
      discountBadge.classList.remove('d-none');
      discountBadge.textContent = rate === 200000 ? '🔥 WHOPPING 55% DISCOUNT UNLOCKED!' : '🔥 33% DISCOUNT SAVED!';
    } else {
      discountBadge.classList.add('d-none');
    }
  }

  sliderMeetings.addEventListener('input', updatePrice);
  sliderHours.addEventListener('input', updatePrice);
  updatePrice();
});
