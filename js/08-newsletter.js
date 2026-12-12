// Traccia 08 · La newsletter
// La consegna è nel README, alla voce "08 · La newsletter".

// # I dati: sono già pronti, non cambiarli.
// I dati arrivano dal form.

/*
  STEPS
  1 - Preparazione: quali elementi della pagina mi servono?
  2 - Ascolto l'invio del form e blocco il ricaricamento della pagina
  3 - Controllo i campi e mostro il messaggio di errore o conferma
*/

// # Il tuo codice
const formNewsletter = document.getElementById('form-newsletter');
const inputNome = document.getElementById('nome');
const inputEmail = document.getElementById('email');
const messaggioEl = document.getElementById('messaggio');

formNewsletter.addEventListener('submit', (event) => {
  event.preventDefault();

  const nome = inputNome.value.trim();
  const email = inputEmail.value.trim();

  if (nome === '' || email === '') {
    messaggioEl.className = 'errore';
    messaggioEl.innerText = 'Scrivi il nome e la email';
  } else {
    messaggioEl.className = 'successo';
    messaggioEl.innerText = `Grazie ${nome}, ti iscriveremo a ${email}`;

    inputNome.value = '';
    inputEmail.value = '';
  }
});

