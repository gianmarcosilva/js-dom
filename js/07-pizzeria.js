// Traccia 07 · Il menu della pizzeria
// La consegna è nel README, alla voce "07 · Il menu della pizzeria".

// # I dati: sono già pronti, non cambiarli.
const menuPizzeria = [
  { nome: 'Margherita', prezzo: 6 },
  { nome: 'Marinara', prezzo: 5 },
  { nome: 'Diavola', prezzo: 7.5 },
  { nome: 'Quattro formaggi', prezzo: 8.5 },
  { nome: 'Napoli', prezzo: 6.5 },
];

/*
  STEPS
  1 - Preparazione: quali elementi della pagina mi servono?
  2 - Stampo all'avvio tutte le pizze del menu con prezzo a due decimali
  3 - Al click sul pulsante filtro le pizze sotto i 7 € e ristampo la lista
*/

// # Il tuo codice
const listaMenuEl = document.getElementById('menu');
const btnFiltra = document.getElementById('btn-filtra');

function stampaMenu(pizze) {
  let html = '';
  pizze.forEach((pizza) => {
    html += `<li>${pizza.nome} <span class="prezzo">${pizza.prezzo.toFixed(2)} €</span></li>`;
  });
  listaMenuEl.innerHTML = html;
}

stampaMenu(menuPizzeria);

btnFiltra.addEventListener('click', () => {
  const pizzeEconomiche = menuPizzeria.filter((pizza) => pizza.prezzo < 7);
  stampaMenu(pizzeEconomiche);
});

