document.addEventListener('DOMContentLoaded', () => {
  const preloader = document.getElementById('preloader');
  if (preloader) {
    setTimeout(() => {
      preloader.style.opacity = '0';
      preloader.style.pointerEvents = 'none';
      setTimeout(() => preloader.remove(), 600);
    }, 1300);
  }

  const toggles = [
    {button: 'navToggle', menu: 'navLinks'},
    {button: 'navToggleGallery', menu: 'navLinksGallery'},
    {button: 'navToggleBooking', menu: 'navLinksBooking'},
    {button: 'navToggleDashboard', menu: 'navLinksDashboard'},
  ];

  toggles.forEach(({button, menu}) => {
    const btn = document.getElementById(button);
    const nav = document.getElementById(menu);
    if (btn && nav) {
      btn.addEventListener('click', () => {
        nav.classList.toggle('open');
      });
    }
  });

  const filterChips = document.querySelectorAll('.chip');
  const galleryItems = document.querySelectorAll('.gallery-item');
  const searchInput = document.getElementById('gallerySearch');
  const previewModal = document.getElementById('previewModal');
  const previewImage = document.getElementById('previewImage');
  const previewCategory = document.getElementById('previewCategory');
  const previewTitle = document.getElementById('previewTitle');
  const closePreview = document.getElementById('closePreview');

  filterChips.forEach(chip => {
    chip.addEventListener('click', () => {
      filterChips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      const filter = chip.dataset.filter;
      galleryItems.forEach(item => {
        item.style.display = filter === 'all' || item.dataset.category === filter ? 'grid' : 'none';
      });
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      const term = searchInput.value.toLowerCase();
      galleryItems.forEach(item => {
        const title = item.querySelector('.gallery-info h3').textContent.toLowerCase();
        const category = item.dataset.category.toLowerCase();
        item.style.display = title.includes(term) || category.includes(term) ? 'grid' : 'none';
      });
    });
  }

  galleryItems.forEach(item => {
    const previewButton = item.querySelector('[data-action="preview"]');
    if (previewButton) {
      previewButton.addEventListener('click', () => {
        const img = item.querySelector('img');
        previewImage.src = img.src;
        previewCategory.textContent = item.dataset.category;
        previewTitle.textContent = item.querySelector('.gallery-info h3').textContent;
        previewModal.classList.add('active');
        previewModal.setAttribute('aria-hidden', 'false');
      });
    }
  });

  if (closePreview) {
    closePreview.addEventListener('click', () => {
      previewModal.classList.remove('active');
      previewModal.setAttribute('aria-hidden', 'true');
    });
  }

  if (previewModal) {
    previewModal.addEventListener('click', event => {
      if (event.target === previewModal) {
        previewModal.classList.remove('active');
        previewModal.setAttribute('aria-hidden', 'true');
      }
    });
  }

  const bookingForm = document.getElementById('bookingForm');
  const summaryEvent = document.getElementById('summaryEvent');
  const summaryDate = document.getElementById('summaryDate');
  const summaryPhotographer = document.getElementById('summaryPhotographer');
  const summaryPackage = document.getElementById('summaryPackage');
  const summaryExtras = document.getElementById('summaryExtras');
  const summaryTotal = document.getElementById('summaryTotal');
  const confirmBooking = document.getElementById('confirmBooking');

  if (bookingForm) {
    const eventType = bookingForm.querySelector('#eventType');
    const shootDate = bookingForm.querySelector('#shootDate');
    const photographer = bookingForm.querySelector('#photographer');
    const packageSelect = bookingForm.querySelector('#package');
    const extras = bookingForm.querySelectorAll('.checkbox-card input');

    const prices = {
      'Classic': 1800,
      'Signature': 3200,
      'Platinum': 5200,
    };

    const updateSummary = () => {
      summaryEvent.textContent = eventType.value;
      summaryDate.textContent = shootDate.value ? `${shootDate.value}` : 'Select your date';
      summaryPhotographer.textContent = photographer.value;
      summaryPackage.textContent = packageSelect.value.split('—')[0].trim();
      const packageKey = packageSelect.value.split('—')[0].trim();
      let total = prices[packageKey] || 0;
      summaryExtras.innerHTML = '';
      extras.forEach(input => {
        if (input.checked) {
          const price = Number(input.dataset.price || 0);
          total += price;
          const li = document.createElement('li');
          li.textContent = `${input.value} +$${price}`;
          summaryExtras.appendChild(li);
        }
      });
      if (!summaryExtras.children.length) {
        summaryExtras.innerHTML = '<li>None selected</li>';
      }
      summaryTotal.textContent = `$${total.toLocaleString()}`;
    };

    bookingForm.addEventListener('input', updateSummary);
    updateSummary();

    if (confirmBooking) {
      confirmBooking.addEventListener('click', () => {
        confirmBooking.textContent = 'Booking Confirmed';
        confirmBooking.disabled = true;
        confirmBooking.style.opacity = '0.8';
      });
    }
  }

  const menuButtons = document.querySelectorAll('.menu-item');
  const dashboardPanels = document.querySelectorAll('[data-panel]');

  menuButtons.forEach(button => {
    button.addEventListener('click', () => {
      menuButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');
      const panel = button.dataset.panel;
      dashboardPanels.forEach(card => {
        card.style.display = card.dataset.panel === panel ? 'block' : 'none';
      });
    });
  });

  if (menuButtons.length) {
    menuButtons[0].click();
  }
});
