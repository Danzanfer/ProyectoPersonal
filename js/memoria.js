// Memoria de pares — versión inicial sin reveal ni timer
const EMOJIS_MEM = ['🌟','🎯','🍀','🔥','💎','🌙','⚡','🎲'];
const MAX_BARAJADAS = 3;
let memCartas, memVolteadas, memEncontrados, memBarajadas, memIntentos, memBloqueado;
let memTimer, memTiempo, memCuentaInt;

function memoriaLimpiar() { clearInterval(memTimer); clearInterval(memCuentaInt); memBloqueado=true; }

function memoriaInit() {
  const pares = [...EMOJIS_MEM,...EMOJIS_MEM];
  for(let i=pares.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [pares[i],pares[j]]=[pares[j],pares[i]]; }
  memCartas    = pares.map((e,i)=>({pos:i,emoji:e,encontrada:false}));
  memVolteadas = []; memEncontrados=0; memBarajadas=0; memIntentos=0; memBloqueado=false;
  memoriaRender();
}
// Nota: posiciones fijas al crear el tablero, nunca cambian
function memoriaRender()    { /* renderizar tablero */ }
function memoriaClickCarta(){ /* lógica de clicks */ }
function memoriaGanar()     { /* calcular coins y guardar datos */ }
function memoriaPerder()    { Coins.restar(15); Coins.init(); }
