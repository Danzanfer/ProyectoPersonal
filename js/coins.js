// Módulo de economía — gestiona coins en localStorage
const Coins = {
  INICIAL: 100,
  get()     { const v = localStorage.getItem('coins'); return v !== null ? parseInt(v) : this.INICIAL; },
  set(n)    { localStorage.setItem('coins', Math.max(0, n)); },
  sumar(n)  { this.set(this.get() + n); },
  restar(n) { this.set(this.get() - n); },
  init()    { document.querySelectorAll('[data-coins]').forEach(el => el.textContent = this.get()); }
};
