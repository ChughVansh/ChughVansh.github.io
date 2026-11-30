// A link with data-seek="<seconds>" inside a <figure> plays that figure's YouTube embed from that time,
// instead of opening YouTube. Without JavaScript the link's href (a youtube.com URL with &t=) still works.
document.addEventListener('click', (event) => {
  const link = event.target.closest('a[data-seek]');
  if (!link) return;
  const frame = link.closest('figure')?.querySelector('iframe');
  if (!frame) return;
  event.preventDefault();
  const url = new URL(frame.src);
  url.searchParams.set('start', link.dataset.seek);
  url.searchParams.set('autoplay', '1');
  frame.src = url.toString();
  frame.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});
