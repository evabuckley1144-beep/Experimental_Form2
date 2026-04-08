console.log("lets see if this remains in your code")

console.log("JS working");

const title = document.getElementById("title");
const content = document.getElementById("revealedContent");

let active = false;

title.addEventListener("click", () => {
  active = true;
  title.classList.add("active");
});

document.addEventListener("keydown", (e) => {
  if (!active) return;

  const letter = e.key.toLowerCase();

  if (letter === "e") {

    title.textContent = "Research Talks";

    content.classList.remove("hidden");

    setTimeout(() => {
      content.classList.add("show");
    }, 10);
  }
});

const dateTitle = document.getElementById("dateTitle");
const dateContent = document.getElementById("dateContent");

let dateActive = false;


dateTitle.addEventListener("click", () => {
  dateActive = true;
  dateTitle.classList.add("active");
});


document.addEventListener("keydown", (e) => {
  const letter = e.key.toLowerCase();


  if (dateActive && letter === "a") {
    dateTitle.textContent = "DATE:";
    
    dateContent.classList.remove("hidden");

    setTimeout(() => {
      dateContent.classList.add("show");
    }, 10);
  }
});

const vanessaTitle = document.getElementById("vanessaTitle");
const vanessaInfo = document.getElementById("vanessaInfo");

let vanessaActive = false;

vanessaTitle.addEventListener("click", () => {
  vanessaActive = true;
  vanessaTitle.classList.add("active");
});


const kelseyTitle = document.getElementById("kelseyTitle");
const kelseyInfo = document.getElementById("kelseyInfo");

let kelseyActive = false;

kelseyTitle.addEventListener("click", () => {
  kelseyActive = true;
  kelseyTitle.classList.add("active");
});



const annaTitle = document.getElementById("annaTitle");
const annaInfo = document.getElementById("annaInfo");

let annaActive = false;

annaTitle.addEventListener("click", () => {
  annaActive = true;
  annaTitle.classList.add("active");
});


document.addEventListener("keydown", (e) => {
  const letter = e.key.toLowerCase();

// Vanessa "i"
  if (vanessaActive && letter === "i") {
    vanessaTitle.textContent = "Vanessa Dion Fletcher Bio";
    vanessaInfo.classList.remove("hidden");
  }

//Kelsey "l"
  if (kelseyActive && letter === "l") {
    kelseyTitle.textContent = "Kelsey Pugh Bio";
    kelseyInfo.classList.remove("hidden");
  }

//Anna "n"
  if (annaActive && letter === "n") {
    annaTitle.textContent = "Anna Stielau Bio";
    annaInfo.classList.remove("hidden");
  }
});
