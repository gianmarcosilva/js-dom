// Traccia 01 · Il benvenuto della libreria
// La consegna è nel README, alla voce "01 · Il benvenuto della libreria".

// # I dati: sono già pronti, non cambiarli.
const nomeNegozio = 'Libreria Pagine Sparse';
const orarioApertura = '9:30';

/*
  STEPS
  1 - Preparazione: quali elementi della pagina mi servono?
  2 - Aggiorno il titolo della pagina con nomeNegozio
  3 - Scrivo il testo con l'orario in grassetto nel paragrafo
*/

// # Il tuo codice
const titoloEl = document.getElementById('titolo');
const orarioEl = document.getElementById('orario');

titoloEl.innerText = nomeNegozio;
orarioEl.innerHTML = `Oggi apriamo alle <strong>${orarioApertura}</strong>`;

