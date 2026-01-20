//USABILITÀ PAGINA

// pulsante "SALVA", salverà il valore in LocalStorage
// pulsante "RESET", rimuoverà il valore precedentemente salvato (se presente).
// pulsante "RICARICA", mostra sopra l’input field il valore precedentemente salvato, se presente.

//collegare i pulsanti a js tramite id

// PULSANTE SALVA
// 1) devo creare una funzione ricorrente
// 2) creo le variabili che mi servono per la funzione
//   2.1) una variabile mi prende l'elemento dal DOM --> con ID
//   2.2)l'altra variabile guarda al valore
// 3) ora definiscol'evento scatenante --> eventlistener
// al click del bottone devo salvare nel LocalStorage
// devo recuperare l'id del tasto per collegare la funzione

/*1. FUORI da qualsiasi funzione:
   - Seleziono il bottone SAVE
   - Aggiung0 l'addEventListener al bottone

2. DENTRO l'addEventListener:
   - Mett0 e.preventDefault() per bloccare il submit del form
   - Seleziono l'input
   - Prendo il valore dall'input
   - Salvo nel localStorage*/

const LOCALSTORAGE_KEY = "saved-text";
const saveButton = document.getElementById("save");

saveButton.addEventListener("click", function (e) {
  e.preventDefault();
  const textName = document.getElementById("text-box"); // riferimento all' <input>
  const currentText = textName.value;
  localStorage.setItem(LOCALSTORAGE_KEY, currentText);
});
