document.querySelectorAll<HTMLElement>('.update-detail-cell').forEach(cell => {
  const detail = cell.querySelector<HTMLElement>('.update-detail');
  const content = cell.querySelector<HTMLElement>('.update-detail-content');
  const button = cell.querySelector<HTMLButtonElement>('.update-detail-toggle');

  if (!detail || !content || !button) return;

  const maxHeight = 200;

  const checkHeight = () => {
    const hasOverflow = content.scrollHeight > maxHeight;

    cell.classList.toggle('has-overflow', hasOverflow);

    if (!hasOverflow) {
      detail.classList.remove('collapsed');
      button.classList.add('collapsed');
    } else if (button.classList.contains('collapsed')) {
      detail.classList.add('collapsed');
    }
  };

  button.addEventListener('click', () => {
    const isCollapsed = detail.classList.toggle('collapsed');
    detail.style.maxHeight = isCollapsed ? '100px' : `${content.scrollHeight}px`;
    button.classList.toggle('collapsed', isCollapsed);
  });

  const observer = new ResizeObserver(checkHeight);
  observer.observe(content);

  checkHeight();

  requestAnimationFrame(() => {
    detail.classList.add('transition-ready');
  });
});