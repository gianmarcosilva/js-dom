// Bonus 1 · I caratteri rimanenti
// La consegna è nel README, alla voce "Bonus 1 · I caratteri rimanenti".

// # I dati: sono già pronti, non cambiarli.
// I dati sono già nella pagina.
const massimoCaratteri = 140;

/*
  STEPS
  1 - Preparazione: quali elementi della pagina mi servono? (textarea e lo span/elemento del contatore)
  2 - Ascolto l'evento "input" sulla textarea
  3 - Calcolo i caratteri rimanenti, aggiorno il testo e aggiungo/tolgo la classe "esaurito"
*/

// # Il tuo codice

// 1 - Preparazione
const campoTesto = document.querySelector('textarea');
const contatore = document.querySelector('span'); // Verifica se nell'HTML ha un id o una classe specifica

// 2 - Evento
campoTesto.addEventListener('input', function () {
  // 3 - Logica
  const caratteriScritti = campoTesto.value.length;
  const rimanenti = massimoCaratteri - caratteriScritti;

  contatore.innerText = rimanenti;

  if (rimanenti < 0) {
    contatore.classList.add('esaurito');
  } else {
    contatore.classList.remove('esaurito');
  }
});

