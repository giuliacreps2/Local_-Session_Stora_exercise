//USABILITÀ PAGINA

//ESERCIZIO 3 - Fermare il tempo e farlo ripartire dallo stesso punto dopo il refresh

const progressBar = document.getElementById("progress-bar");
const second = document.getElementById("second");
let timerId;

// 1. RECUPERO: All'avvio leggiamo cosa c'è in memoria.
// Se non c'è nulla, partiamo da 0. Usiamo parseInt perché il storage salva stringhe.
let counter = parseInt(sessionStorage.getItem("timePassed")) || 0;

// Funzione per aggiornare l'interfaccia
const updateUI = () => {
  second.innerText = counter;
  progressBar.style.width = counter + "%";
};

// Mostro subito il valore recuperato prima che parta il timer
updateUI();

const runningTime = function () {
  counter++; // Incremento

  // 2. SALVATAGGIO: Sovrascrivo il valore in memoria
  sessionStorage.setItem("timePassed", counter);

  // 3. AGGIORNAMENTO DOM
  updateUI();
};

// Faccio partire il timer
timerId = setInterval(runningTime, 1000);

//stop button
const stopButton = document.getElementById("stop");

stopButton.addEventListener("click", function (e) {
  e.preventDefault();
  clearInterval(timerId);
});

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
const titleDisplay = document.getElementById("template-literals");

saveButton.addEventListener("click", function (e) {
  e.preventDefault();
  const textName = document.getElementById("text-box"); // riferimento all' <input>
  const currentText = textName.value;
  localStorage.setItem(LOCALSTORAGE_KEY, currentText);
  titleDisplay.innerText = currentText;

  clearInterval(timerId);
  sessionStorage.removeItem("timePassed");
  counter = 0;

  second.innerText = counter;
  progressBar.style.width = counter + "%";
  timerId = setInterval(runningTime, 1000);
});

const resetButton = document.getElementById("reset");

resetButton.addEventListener("click", function (e) {
  e.preventDefault();
  clearInterval(timerId);
  const textName = document.getElementById("text-box");
  localStorage.removeItem(LOCALSTORAGE_KEY);
  textName.value = "";
  sessionStorage.removeItem("timePassed");
  progressBar.style.width = "0%";
  second.innerText = 0;
});

const reloadButton = document.getElementById("load");

reloadButton.addEventListener("click", function (e) {
  e.preventDefault();
  const savedValue = localStorage.getItem(LOCALSTORAGE_KEY);
  if (savedValue !== null) {
    const textArea = document.getElementById("text-box");
    textArea.value = savedValue;
  }
});

//ESERCIZIO 2 - Timer Train

//creo un contatore che tenga conto del tempo che passa 30sec, utilizzando sessionStorage
//Aggiornando la pagina il valore prosegue,
//chiudendo la pagina - ovviamente - ricomincia Il valore del contatore deve aggiornarsi ad ogni secondo.

/*const progressBar = document.getElementById("progress-bar");
const second = document.getElementById("second");
const textName = document.getElementById("text-box");
const currentText = textName.value;
let counter = 0;
const durataMax = 20;

const runningTime = function () {
  (counter++, sessionStorage.setItem("timePassed", counter));
  second.innerText = counter;
  const seconds = (counter / durataMax) * 100;
  progressBar.style.width = seconds + "%";

  if (sessionStorage.getItem("timePassed")) {
    counter = parseInt(sessionStorage.getItem("timePassed"));
  }

  if (counter >= durataMax) {
    sessionStorage.removeItem("timePassed");
    sessionStorage.removeItem(LOCALSTORAGE_KEY);
    textName.value = "";
    window.location.reload();
  }
};

setInterval(runningTime, 1000);*/

//stoppo il timer

/*const progressBar = document.getElementById("progress-bar");
const second = document.getElementById("second");
let counter = parseInt(sessionStorage.getItem("timePassed")) || 0;

const runningTime = function () {
  (counter++, sessionStorage.setItem("timePassed", counter));
  second.innerText = counter;
  progressBar.style.width = counter + "%";

  if (window.location.reload) {.           //SETITEM NON può stare con window.location.reload
    sessionStorage.setItem(counter);
  } else {
  }
};
setInterval(runningTime, 1000);*/
