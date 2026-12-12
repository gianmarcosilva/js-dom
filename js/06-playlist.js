// Traccia 06 · La playlist
// La consegna è nel README, alla voce "06 · La playlist".

// # I dati: sono già pronti, non cambiarli.
const braniPlaylist = ['Azzurro', 'Volare', 'Felicità', 'Sarà perché ti amo', 'Vamos a la playa'];

/*
  STEPS
  1 - Preparazione: quali elementi della pagina mi servono?
  2 - Costruisco la stringa HTML dei <li> con un ciclo
  3 - Inserisco la lista nel DOM in una volta sola e aggiorno il conteggio
*/

// # Il tuo codice
const listaEl = document.getElementById('playlist');
const totaleBraniEl = document.getElementById('totale-brani');

let htmlLista = '';
braniPlaylist.forEach((brano) => {
  htmlLista += `<li>${brano}</li>`;
});

listaEl.innerHTML = htmlLista;
totaleBraniEl.innerText = `${braniPlaylist.length} brani`;

