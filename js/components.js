// ── Pool Water Ripple ─────────────────────────────────────────────────────────
AFRAME.registerComponent('water-ripple', {
  schema: {
    speed:     { type: 'number', default: 0.4 },
    amplitude: { type: 'number', default: 0.03 }
  },
  init() {
    this.time = 0;
    this.baseY = parseFloat(this.el.getAttribute('position').y) || 0.05;
  },
  tick(t, dt) {
    this.time += dt * 0.001;
    const y = this.baseY + Math.sin(this.time * this.data.speed * Math.PI * 2) * this.data.amplitude;
    const pos = this.el.getAttribute('position');
    this.el.setAttribute('position', { x: pos.x, y, z: pos.z });
    const hue = 195 + Math.sin(this.time * 0.3) * 8;
    this.el.setAttribute('material', 'color', `hsl(${hue}, 80%, 50%)`);
  }
});

// ── Room Label Detector ───────────────────────────────────────────────────────
AFRAME.registerComponent('room-detector', {
  init() {
    this.player = document.getElementById('player');
    this.tick   = AFRAME.utils.throttleTick(this.tick, 400, this);
  },
  tick() {
    const pos = this.player && this.player.getAttribute('position');
    if (!pos) return;

    let room = 'Exterior';

    if      (pos.z > 25)                                             room = 'Entrance Gate';
    else if (pos.z > 18 && pos.z < 26)                              room = 'Driveway';
    else if (pos.z > 6  && pos.z < 18 && Math.abs(pos.x) < 10)     room = 'Pool Area';
    else if (pos.z > -2 && pos.z < 6)                               room = 'Entrance';
    else if (pos.z < -2 && pos.z > -17 && pos.y < 7)               room = 'Ground Floor';
    else if (pos.z < -2 && pos.z > -17 && pos.y >= 7)              room = 'Upper Floor';
    else if (pos.x > 14)                                             room = 'Carport';

    const label = document.getElementById('room-label');
    if (label && label.textContent !== room) {
      label.style.opacity = '0';
      setTimeout(() => {
        label.textContent   = room;
        label.style.opacity = '1';
      }, 250);
    }
  }
});

console.log('[VillaAurum] Components registered.');