// Traccia 02 · I libri in saldo
// La consegna è nel README, alla voce "02 · I libri in saldo".

// # I dati: sono già pronti, non cambiarli.
// I dati sono già nella pagina: sono i libri della lista.

/*
  STEPS
  1 - Preparazione: quali elementi della pagina mi servono?
  2 - Aggiungo la classe 'evidenziato' a tutti i libri con classe .in-saldo
  3 - Scrivo il totale dei libri in saldo nel paragrafo
*/

// # Il tuo codice
const libriInSaldo = document.querySelectorAll('.in-saldo');
const conteggioEl = document.getElementById('conteggio');

libriInSaldo.forEach((libro) => {
  libro.classList.add('evidenziato');
});

conteggioEl.innerText = `Libri in saldo: ${libriInSaldo.length}`;


