// Traccia 03 · Il tema scuro
// La consegna è nel README, alla voce "03 · Il tema scuro".

// # I dati: sono già pronti, non cambiarli.
// I dati sono già nella pagina.

/*
  STEPS
  1 - Preparazione: quali elementi della pagina mi servono?
  2 - Al click sul pulsante attivo/disattivo la classe 'tema-scuro' sul body
  3 - Aggiorno il testo del pulsante in base al tema attivo
*/

// # Il tuo codice
const bodyEl = document.body;
const btnTema = document.getElementById('btn-tema');

btnTema.addEventListener('click', () => {
  bodyEl.classList.toggle('tema-scuro');

  if (bodyEl.classList.contains('tema-scuro')) {
    btnTema.innerText = 'Tema chiaro';
  } else {
    btnTema.innerText = 'Tema scuro';
  }
});



