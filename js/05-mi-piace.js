// Traccia 05 · Il contatore dei "Mi piace"
// La consegna è nel README, alla voce "05 · Il contatore dei "Mi piace"".

// # I dati: sono già pronti, non cambiarli.
// I dati sono già nella pagina.
const massimoLike = 10;

/*
  STEPS
  1 - Preparazione: quali elementi della pagina mi servono?
  2 - Al click su "Mi piace" incremento il contatore e controllo il limite massimo
  3 - Al click su "Azzera" riporto il contatore a 0 e ripristino pulsante e messaggio
*/

// # Il tuo codice
const contatoreEl = document.getElementById('contatore');
const btnLike = document.getElementById('btn-like');
const btnAzzera = document.getElementById('btn-azzera');
const messaggioEl = document.getElementById('messaggio');

let conteggio = 0;

btnLike.addEventListener('click', () => {
  if (conteggio < massimoLike) {
    conteggio++;
    contatoreEl.innerText = conteggio;

    if (conteggio === massimoLike) {
      btnLike.disabled = true;
      messaggioEl.innerText = 'Hai raggiunto il massimo';
    }
  }
});

btnAzzera.addEventListener('click', () => {
  conteggio = 0;
  contatoreEl.innerText = conteggio;
  btnLike.disabled = false;
  messaggioEl.innerText = '';
});

