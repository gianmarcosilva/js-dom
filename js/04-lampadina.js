// Traccia 04 · La lampadina
// La consegna è nel README, alla voce "04 · La lampadina".

// # I dati: sono già pronti, non cambiarli.
// I dati sono già nella pagina. Le due immagini sono nella cartella img.

/*
  STEPS
  1 - Preparazione: quali elementi della pagina mi servono?
  2 - Creo una variabile per ricordare lo stato della lampadina
  3 - Al click aggiorno immagine, testo alternativo e testo del pulsante
*/

// # Il tuo codice
const imgLampadina = document.getElementById('lampadina');
const btnInterruttore = document.getElementById('interruttore');
let isAccesa = false;

btnInterruttore.addEventListener('click', () => {
  isAccesa = !isAccesa;

  if (isAccesa) {
    imgLampadina.src = 'img/lampadina-accesa.svg';
    imgLampadina.alt = 'Lampadina accesa';
    btnInterruttore.innerText = 'Spegni';
  } else {
    imgLampadina.src = 'img/lampadina-spenta.svg';
    imgLampadina.alt = 'Lampadina spenta';
    btnInterruttore.innerText = 'Accendi';
  }
});

