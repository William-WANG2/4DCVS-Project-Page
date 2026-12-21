(() => {
  const track = document.getElementById('author-track');
  if (Math.random() < 0.5) track.append(track.firstElementChild);

  // Repeat the pair for a seamless loop, with only one tab stop per author.
  for (const name of [...track.children]) {
    const copy = name.cloneNode(true);
    copy.setAttribute('aria-hidden', 'true');
    copy.querySelector('a').tabIndex = -1;
    track.append(copy);
  }
  track.classList.add('scrolling');
})();
