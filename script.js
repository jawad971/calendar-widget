const monthNameEl = document.querySelector(`#month-name`)
const dayNameEl = document.querySelector(`#day-name`)
const dayNumEl = document.querySelector(`#day-number`)
const yearEl = document.querySelector(`#year`)

const date = new Date();
// console.log(date.getDate());
// console.log(date.getDay());
// console.log(date.getFullYear());
// console.log(date.getMonth());
// const month = date.getMonth()
monthNameEl.innerHTML = date.toLocaleDateString(`eng`,{month: `long`})

dayNameEl.innerText = date.toLocaleDateString(`eng`,{ weekday: `long`})

dayNumEl.innerText = date.getDate()

yearEl.innerText = date.getFullYear()

