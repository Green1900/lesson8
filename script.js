alert("Привет от JavaScript!");

const FunFact = document.getElementById("funfact");

FunFact.addEventListener("click", function() {
    alert("У меня уровень Английского B2")
})

let name = prompt("Скажи свое имя:)");

if (name) {
    name = name.toUpperCase();
    alert("Привета " + name + "!");
} else {
    alert("Введи имя")
}


const Greet = document.getElementById("salam");

function salam() {
    alert("Привет " + name + "!");
}

let age = 11;

if (age <= 10) {
    alert("Ты еще не дорос...")
} else {
    alert("Добро Пожаловать!")
}

let FavoriteGames = "CoD, RDR, Stray, CS"

for(i = 0; i === FavoriteGames; i++) {
    console.log("Любимая игра" + i + FavoriteGames);
}

let number = 5;

function isEven(number) {
  if (number % 2 === 0) {
    return true;
  } else {
    return false;
  }
}

console.log(isEven(number));

const button = document.getElementById("bc");

const button1 = document.getElementById("txtsz");

const background = document.getElementById("fed");

const paragraph = document.getElementById("im");

button.addEventListener("click", function() {
    background.style.backgroundColor = "red"
})

button1.addEventListener("click", function() {
    paragraph.style.fontWeight = "Bold"
})

let clickСount = 0; 

const con = document.getElementById("Counter");
const b1 = document.getElementById("B1");
const b2 = document.getElementById("B2");

b1.addEventListener("click", function() {
    clickСount++;
    con.textContent = clickСount;
});

b2.addEventListener("click", function() {
    clickСount = 0;
    con.textContent = clickСount;
});

