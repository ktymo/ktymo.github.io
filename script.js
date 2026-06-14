// Efecto de "tipeo" en la terminal del hero
const phrases = [
  "whoami",
  "> Karen Tymoszczuk — corredora inmobiliaria",
  "cd /carrera-it",
  "> estudiando Tecnico en Full Stack @ UPC",
  "echo $OBJETIVO",
  "> primera oportunidad en programacion"
];

const el = document.getElementById('typed');
let phraseIndex = 0;
let charIndex = 0;
let deleting = false;

function tick(){
  const current = phrases[phraseIndex];

  if(!deleting){
    el.textContent = current.slice(0, charIndex + 1);
    charIndex++;
    if(charIndex === current.length){
      deleting = true;
      setTimeout(tick, 1400);
      return;
    }
  } else {
    el.textContent = current.slice(0, charIndex - 1);
    charIndex--;
    if(charIndex === 0){
      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
    }
  }

  setTimeout(tick, deleting ? 30 : 55);
}

tick();
