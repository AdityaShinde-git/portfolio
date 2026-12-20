// 3D hover for the closing section: the scene tilts toward the pointer, headline letters lift out
// of the page as the cursor passes, project tiles tilt with a moving glare, buttons lean in.

const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));

export function bindClosing3D(closing) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const scene = closing.querySelector('.career-3d');
  const chars = [...closing.querySelectorAll('.ch')];
  const pointer = { x: 0, y: 0 };
  let frame = 0;

  const apply = () => {
    frame = 0;
    const bounds = closing.getBoundingClientRect();
    const nx = (pointer.x - bounds.left) / bounds.width - 0.5;
    const ny = (pointer.y - bounds.top) / bounds.height - 0.5;
    scene.style.setProperty('--ry', `${(nx * 9).toFixed(2)}deg`);
    scene.style.setProperty('--rx', `${(-ny * 7).toFixed(2)}deg`);
    chars.forEach(char => {
      const box = char.getBoundingClientRect();
      const distance = Math.hypot(pointer.x - (box.left + box.width / 2), pointer.y - (box.top + box.height / 2));
      char.style.setProperty('--l', clamp(1 - distance / 170).toFixed(3));
    });
  };

  closing.addEventListener('pointermove', event => {
    if (event.pointerType === 'touch') return;
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    if (!frame) frame = requestAnimationFrame(apply);
  });
  closing.addEventListener('pointerleave', () => {
    cancelAnimationFrame(frame);
    frame = 0;
    scene.style.setProperty('--rx', '0deg');
    scene.style.setProperty('--ry', '0deg');
    chars.forEach(char => char.style.setProperty('--l', '0'));
  });

  // Project tiles: tilt toward the cursor and move the glare under it.
  closing.querySelectorAll('.career-tile').forEach(tile => {
    tile.addEventListener('pointermove', event => {
      if (event.pointerType === 'touch') return;
      const box = tile.getBoundingClientRect();
      const x = clamp((event.clientX - box.left) / box.width);
      const y = clamp((event.clientY - box.top) / box.height);
      tile.style.setProperty('--ry', `${((x - 0.5) * 18).toFixed(2)}deg`);
      tile.style.setProperty('--rx', `${((0.5 - y) * 14).toFixed(2)}deg`);
      tile.style.setProperty('--gx', `${(x * 100).toFixed(1)}%`);
      tile.style.setProperty('--gy', `${(y * 100).toFixed(1)}%`);
    });
    tile.addEventListener('pointerleave', () => {
      tile.style.setProperty('--rx', '0deg');
      tile.style.setProperty('--ry', '0deg');
    });
  });

  // Buttons lean toward the cursor.
  closing.querySelectorAll('.career-cta, .career-ghost').forEach(button => {
    button.addEventListener('pointermove', event => {
      if (event.pointerType === 'touch') return;
      const box = button.getBoundingClientRect();
      const dx = (event.clientX - (box.left + box.width / 2)) / box.width;
      const dy = (event.clientY - (box.top + box.height / 2)) / box.height;
      button.style.setProperty('--tx', `${(dx * 12).toFixed(1)}px`);
      button.style.setProperty('--ty', `${(dy * 10).toFixed(1)}px`);
      button.style.setProperty('--ry', `${(dx * 16).toFixed(1)}deg`);
      button.style.setProperty('--rx', `${(-dy * 16).toFixed(1)}deg`);
    });
    button.addEventListener('pointerleave', () => {
      ['--tx', '--ty'].forEach(name => button.style.setProperty(name, '0px'));
      ['--rx', '--ry'].forEach(name => button.style.setProperty(name, '0deg'));
    });
  });
}