(() => {
  'use strict';

  /* ---------------------------------------------------------------------
     Publications: "Selected" / "All" toggle.
     Without JavaScript every paper is listed and the toggle stays hidden.
     --------------------------------------------------------------------- */
  const list = document.querySelector('.pub-list');
  const papers = [...document.querySelectorAll('.pub')];
  const toggles = [...document.querySelectorAll('[data-filter]')];
  const status = document.getElementById('publication-status');

  const isSelected = paper => paper.dataset.selected === 'true';
  const counts = { selected: papers.filter(isSelected).length, all: papers.length };
  document.querySelectorAll('[data-count]').forEach(el => { el.textContent = ` (${counts[el.dataset.count]})`; });

  const showPapers = (filter, announce = true) => {
    list.dataset.show = filter;
    toggles.forEach(toggle => toggle.setAttribute('aria-pressed', String(toggle.dataset.filter === filter)));
    if (announce) {
      status.textContent = filter === 'all'
        ? `Showing all ${counts.all} publications.`
        : `Showing ${counts.selected} selected publications.`;
    }
  };
  toggles.forEach(toggle => toggle.addEventListener('click', () => showPapers(toggle.dataset.filter)));

  /* A link to a paper that is not among the selected ones (for example from
     the Research section, or a shared URL) switches the list to "All" first. */
  const paperFor = hash => {
    if (!hash || !hash.startsWith('#paper-')) return null;
    const target = document.getElementById(decodeURIComponent(hash.slice(1)));
    return target && target.classList.contains('pub') ? target : null;
  };
  const reveal = hash => {
    const target = paperFor(hash);
    if (!target || isSelected(target) || list.dataset.show === 'all') return null;
    showPapers('all');
    return target;
  };
  document.querySelectorAll('a[href^="#paper-"]').forEach(link => {
    link.addEventListener('click', () => { reveal(link.getAttribute('href')); });
  });
  const revealFromLocation = () => {
    const target = reveal(window.location.hash);
    if (target) target.scrollIntoView();
  };
  window.addEventListener('hashchange', revealFromLocation);
  revealFromLocation();

  /* ---------------------------------------------------------------------
     BibTeX dialog.
     --------------------------------------------------------------------- */
  const dialog = document.getElementById('citation-dialog');
  const citationTitle = document.getElementById('citation-title');
  const citationText = document.getElementById('citation-text');
  const copyStatus = document.getElementById('copy-status');
  const citations = JSON.parse(document.getElementById('citation-data').textContent);

  document.querySelectorAll('[data-citation]').forEach(button => {
    button.addEventListener('click', () => {
      const data = citations[button.dataset.citation];
      if (!data) return;
      citationTitle.textContent = data.title;
      citationText.value = data.bibtex;
      copyStatus.textContent = '';
      dialog.showModal();
    });
  });

  /* Clicking the backdrop closes the dialog. */
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    const outside = event.clientX < box.left || event.clientX > box.right ||
      event.clientY < box.top || event.clientY > box.bottom;
    if (outside) dialog.close();
  });

  document.getElementById('copy-citation').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(citationText.value);
      copyStatus.textContent = 'Citation copied.';
    } catch {
      citationText.focus();
      citationText.select();
      copyStatus.textContent = 'Citation selected. Press Ctrl+C (or ⌘C) to copy.';
    }
  });

  /* ---------------------------------------------------------------------
     "Back to Top" appears once the page has been scrolled.
     --------------------------------------------------------------------- */
  const backToTop = document.getElementById('back-to-top');
  let scheduled = false;
  const syncBackToTop = () => {
    backToTop.hidden = window.scrollY < 600;
    scheduled = false;
  };
  window.addEventListener('scroll', () => {
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(syncBackToTop);
    }
  }, { passive: true });
  syncBackToTop();
})();
