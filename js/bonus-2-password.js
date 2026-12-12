// Bonus 2 · Mostra la password
// La consegna è nel README, alla voce "Bonus 2 · Mostra la password".

// # I dati: sono già pronti, non cambiarli.
// I dati sono già nella pagina.

/*
  STEPS
  1 - Preparazione: quali elementi della pagina mi servono? (campo input e pulsante)
  2 - Ascolto l'evento "click" sul pulsante
  3 - Controllo il type attuale dell'input: se è "password" lo passo a "text" (e viceversa) e cambio il testo del bottone
*/

// # Il tuo codice

// 1 - Preparazione
const campoPassword = document.querySelector('input');
const bottoneMostra = document.querySelector('button');

// 2 - Evento
bottoneMostra.addEventListener('click', function () {
  // 3 - Logica
  if (campoPassword.type === 'password') {
    campoPassword.type = 'text';
    bottoneMostra.innerText = 'Nascondi';
  } else {
    campoPassword.type = 'password';
    bottoneMostra.innerText = 'Mostra';
  }
});

