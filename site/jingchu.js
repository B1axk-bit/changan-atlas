(() => {
  const cover = document.getElementById('cover');
  const book = document.getElementById('book');
  const chapters = Array.from(book.querySelectorAll('article'));
  const pause = document.getElementById('pause');
  const still = document.getElementById('still');
  const title = document.title;
  let active;

  function render() {
    const last = active;
    active = chapters.find(item => item.id === location.hash.slice(1));
    if (still.open) still.close();
    for (const item of chapters) {
      item.hidden = item !== active;
      item.querySelector('details').open = false;
    }
    cover.hidden = !!active;
    book.hidden = !active;
    pause.hidden = !!active;
    const heading = active?.querySelector('h2');
    document.title = active ? heading.textContent + ' · 长安静处' : title;
    if (heading) heading.focus({preventScroll:true});
    else if (last) cover.querySelector('a[href="#' + last.id + '"]').focus({preventScroll:true});
    window.scrollTo(0, 0);
  }

  function stopHere() {
    still.dataset.kind = active?.id || 'cover';
    still.querySelector('#invitation').textContent = active
      ? active.querySelector('aside p').textContent
      : '看一会儿远山。让呼吸自己来，自己走。';
    still.showModal();
  }

  for (const link of book.querySelectorAll('a[href^="https:"]')) {
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  }
  for (const button of book.querySelectorAll('[data-pause]')) {
    button.addEventListener('click', stopHere);
  }
  pause.addEventListener('click', stopHere);
  window.addEventListener('hashchange', render);
  render();
})();
