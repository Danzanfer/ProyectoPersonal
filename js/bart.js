// BART — Balloon Analogue Risk Task
// Versión inicial: 5 globos, multa proporcional, sin timer global
const GLOBOS = [
  { color: '#50c878', label: 'Seguro',    min: 80, max: 100, premioBase: 2 },
  { color: '#4a9eff', label: 'Moderado',  min: 40, max: 60,  premioBase: 4 },
  { color: '#ff9f40', label: 'Moderado',  min: 40, max: 60,  premioBase: 4 },
  { color: '#ff6b6b', label: 'Inestable', min: 1,  max: 30,  premioBase: 8 },
  { color: '#c678ff', label: 'Inestable', min: 1,  max: 30,  premioBase: 8 },
];
let bartIdx, pompadas, limiteGlobo, coinsAcum, histBart, totalExplotados;

function bartNuevoLimite(g) { return g.min + Math.floor(Math.random()*(g.max-g.min+1)); }
function bartPremioActual() { const g=GLOBOS[bartIdx]; return Math.round(pompadas*g.premioBase*(1+pompadas/limiteGlobo)); }
function bartMultaActual()  { const g=GLOBOS[bartIdx]; return Math.round(limiteGlobo*g.premioBase*2*0.6*(pompadas/limiteGlobo)); }
function bartLimpiar()      { /* placeholder */ }

function bartInit() {
  bartIdx=0; pompadas=0; coinsAcum=0; histBart=[]; totalExplotados=0;
  limiteGlobo = bartNuevoLimite(GLOBOS[0]);
  bartRender();
}
function bartRender()  { /* ver versión final */ }
function bartInflar()  { pompadas++; if(pompadas>=limiteGlobo) bartReventar(); else bartRender(); }
function bartReventar(){ coinsAcum -= bartMultaActual(); totalExplotados++; pompadas=0; bartIdx++; }
function bartParar()   { coinsAcum += bartPremioActual(); histBart.push(pompadas); pompadas=0; bartIdx++; }
function bartFin()     { Coins.sumar(coinsAcum); Coins.init(); }
