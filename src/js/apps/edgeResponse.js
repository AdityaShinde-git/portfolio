export function bindEdgeResponse(element) {
  let latest = null;
  let frame = 0;

  const reset = () => {
    latest = null;
    cancelAnimationFrame(frame);
    frame = 0;
    element.style.setProperty('--edge-strength', '0');
  };

  element.addEventListener('pointermove', event => {
    if (event.pointerType === 'touch') return;
    latest = { x: event.clientX, y: event.clientY };
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      if (!latest) return;
      const bounds = element.getBoundingClientRect();
      const x = latest.x - bounds.left;
      const y = latest.y - bounds.top;
      const edgeDistance = Math.min(x, y, bounds.width - x, bounds.height - y);
      element.style.setProperty('--edge-x', `${x}px`);
      element.style.setProperty('--edge-y', `${y}px`);
      element.style.setProperty('--edge-strength', String(Math.max(0, 1 - edgeDistance / 52)));
    });
  });
  element.addEventListener('pointerleave', reset);
}
