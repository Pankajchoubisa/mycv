(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.site-nav');
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
      menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation');
    }));
  }

  const dialog = document.querySelector('.preview-dialog');
  const dialogImage = dialog?.querySelector('.dialog-image');
  const dialogTitle = dialog?.querySelector('.dialog-title');
  const closeButton = dialog?.querySelector('.dialog-close');
  document.querySelectorAll('[data-preview]').forEach(button => {
    button.addEventListener('click', () => {
      if (!dialog || !dialogImage) return;
      dialogImage.src = button.dataset.preview;
      dialogImage.alt = `${button.dataset.title || 'Project'} screenshot enlarged`;
      if (dialogTitle) dialogTitle.textContent = button.dataset.title || 'Project preview';
      dialog.showModal();
    });
  });
  closeButton?.addEventListener('click', () => dialog.close());
  dialog?.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog?.addEventListener('close', () => { if (dialogImage) dialogImage.src = ''; });


  // Filter portfolio cards without reloading the page.
  const filterButtons = [...document.querySelectorAll('.project-filter')];
  const projectCards = [...document.querySelectorAll('.project-card[data-category]')];
  const visibleCount = document.getElementById('visible-project-count');
  const filterResult = document.getElementById('filter-result');
  const emptyState = document.getElementById('project-empty');
  const filterLabels = {
    all: 'all', aem: 'AEM', wordpress: 'WordPress', shopify: 'Shopify',
    react: 'React / Frontend', design: 'UI/UX & Design', other: 'other website'
  };
  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      const selected = button.dataset.filter;
      let count = 0;
      filterButtons.forEach(item => {
        const active = item === button;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      projectCards.forEach(card => {
        const visible = selected === 'all' || card.dataset.category === selected;
        card.hidden = !visible;
        if (visible) count += 1;
      });
      if (visibleCount) visibleCount.textContent = String(count);
      if (filterResult) {
        filterResult.textContent = selected === 'all'
          ? `Showing all ${count} projects`
          : `Showing ${count} ${filterLabels[selected]} ${count === 1 ? 'project' : 'projects'}`;
      }
      if (emptyState) emptyState.hidden = count !== 0;
    });
  });

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('is-visible'));
  }
})();
