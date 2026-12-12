// Traccia 09 · Il carrello della frutta
// La consegna è nel README, alla voce "09 · Il carrello della frutta".

// # I dati: sono già pronti, non cambiarli.
const listinoFrutta = [
  { nome: 'Mele', prezzoAlChilo: 2.2 },
  { nome: 'Arance', prezzoAlChilo: 1.8 },
  { nome: 'Cachi', prezzoAlChilo: 3 },
  { nome: 'Melograni', prezzoAlChilo: 4.5 },
];

/*
  STEPS
  1 - Preparazione: quali elementi della pagina mi servono?
  2 - Popolo la select all'avvio con le opzioni di listinoFrutta
  3 - Al submit valido i chili, aggiungo la riga al carrello e aggiorno il totale
*/

// # Il tuo codice
const selectFrutto = document.getElementById('frutto');
const formOrdine = document.getElementById('form-ordine');
const inputChili = document.getElementById('chili');
const listaCarrello = document.getElementById('carrello');
const totaleEl = document.getElementById('totale');
const erroreEl = document.getElementById('errore');

let totaleCarrello = 0;

let opzioniHtml = '';
listinoFrutta.forEach((frutto) => {
  opzioniHtml += `<option value="${frutto.nome}">${frutto.nome} (${frutto.prezzoAlChilo.toFixed(2)} €/kg)</option>`;
});
selectFrutto.innerHTML = opzioniHtml;

formOrdine.addEventListener('submit', (event) => {
  event.preventDefault();

  const chili = Number(inputChili.value);

  if (!chili || chili < 1) {
    erroreEl.innerText = 'Scrivi quanti chili, da 1 in su';
    return;
  }

  erroreEl.innerText = '';

  const nomeScelto = selectFrutto.value;
  const fruttoTrovato = listinoFrutta.find((item) => item.nome === nomeScelto);

  const costoRiga = fruttoTrovato.prezzoAlChilo * chili;
  totaleCarrello += costoRiga;

  listaCarrello.innerHTML += `<li>${fruttoTrovato.nome}, ${chili} kg: ${costoRiga.toFixed(2)} €</li>`;
  totaleEl.innerText = `${totaleCarrello.toFixed(2)} €`;
});


