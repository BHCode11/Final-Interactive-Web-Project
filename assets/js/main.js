let viz = document.querySelector("svg");
let count = document.querySelector("#count");
count.addEventListener("input", generate);
let blank = document.querySelector("#blank");
let reroll = document.querySelector("#reroll");
let nameUpdate = document.querySelector("#name");
let nameInput = document.querySelector("#name-input");
let contrastToggle = document.querySelector("#contrast-toggle");
let templateToggle = document.querySelector("#template-toggle");
let sentence = document.querySelector(".page-heading");




let templates = [
    "{name} is {blank}.",
    "Today, {name} looks {blank}.",
    "{name}, you are {blank}!",
    "Everyone thinks {name} is {blank}.",
    "The pond says {name} is {blank}.",
    "The verdict is in. {name} is 100% {blank}.",
    "{name} is the definition of {blank}.",
    "I don't know how many times I have to say it, but {name} is {blank}.",
    "The world is lucky to have {blank} {name}.",
    "If I had to describe {name}, it would be {blank}.",
    "I can't believe how {blank} {name} is.",
];
let currentTemplate = templates[0];
let wordClickCount = 0;

contrastToggle.addEventListener("click", () => {
    let enabled = document.body.classList.toggle("bodyHighContrastText");
    contrastToggle.setAttribute("aria-pressed", String(enabled));
});

templateToggle.addEventListener("click", () => {
    currentTemplate = randomFromArray(templates);
    renderTemplate(currentTemplate);
});

nameInput.addEventListener("input", () => {
    nameUpdate.textContent = nameInput.value.trim() || "[name]";
});

reroll.addEventListener("click", () => {
    blank.textContent = "[Blank]";
    generate();
});

document.addEventListener("keydown", (event) => {
    if (!/^[1-5]$/.test(event.key) || event.target.matches("input, textarea, select, [contenteditable='true']")) {
        return;
    }

    let word = viz.querySelectorAll(".word")[Number(event.key) - 1];
    if (word) {
        selectWord(word.textContent);
    }
});


// Colors for the words.
const colors = ["ff9999", "99ccff", "99e6a1", "ffeb99", "d4a5ff", "ffbd80"];

// Word bank.
let words = ["Cool", "Awesome", "Amazing", "Nice", "Epic", "Fantastic", "Incredible", "Beautiful", "Stunning", "Great", "Phenomenal", "Impecable", "Outstanding", "Remarkable", "Spectacular", "Fabulous", "Brilliant", "Gorgeous", "Sensational", "Superb", "Magnificent", "Splendid", "Terrific", "Marvelous", "Exquisite", "Exceptional", "Wonderful", "Astonishing", "Breathtaking", "Dazzling", "Flawless", "Impressive", "Out of this World", "Lovely"];


function generate() {
        let countValue = Number(count.value);
        let viewportWidth = viz.clientWidth || window.innerWidth;
        let viewportHeight = viz.clientHeight || window.innerHeight;
        let fontSize = viewportWidth * (viewportWidth <= 800 ? .055 : .05);
        let texts = [];

    viz.innerHTML = '';
    viz.setAttribute("viewBox", `0 0 ${viewportWidth} ${viewportHeight}`);
    for (let i = 0; i < countValue; i++) {
        let word = randomFromArray(words);
        let text = document.createElementNS("http://www.w3.org/2000/svg", "text");
        text.classList.add("word");
        text.setAttribute("font-size", fontSize);
        text.setAttribute("fill", `#${randomFromArray(colors)}`);
        text.textContent = word;
        text.addEventListener("click", () => {
            selectWord(word);
        });
        viz.appendChild(text);
        texts.push(text);

    }
    // Calculate the total width of the words and adjust their positions to viewport.
    let widths = texts.map(text => text.getComputedTextLength());
    let gap = fontSize * .5;
    let totalWidth = widths.reduce((total, width) => total + width, 0) + gap * (texts.length - 1);
    let fitScale = totalWidth > 0 ? Math.min(1, viewportWidth * .9 / totalWidth) : 1;
    let x = (viewportWidth - totalWidth * fitScale) * .5;
    let y = viewportHeight * .8;

    texts.forEach((text, index) => {
        let width = widths[index] * fitScale;
    text.setAttribute("font-size", fontSize * fitScale);
    text.setAttribute("x", x + width * .5);
    text.setAttribute("y", y);
        x += width + gap * fitScale;
    });
}

// Select a word and update the blank spot.
function selectWord(word) {
    blank.textContent = word;
    wordClickCount++;

// Toggles the background 5 clicks.
    if (wordClickCount % 5 === 0) {
        document.body.classList.toggle("light-background");
    }
}
 // Render the template with the current name and blank.
function renderTemplate(template) {
    let fragment = document.createDocumentFragment();
    template.split(/(\{name\}|\{blank\})/g).forEach(part => {

        if (part === "{name}") {
            fragment.appendChild(nameUpdate);
        } 
        
        else if (part === "{blank}") {
            fragment.appendChild(blank);
        } 
        
        else {
            fragment.appendChild(document.createTextNode(part));
        }
    });
    sentence.replaceChildren(fragment);

}

// listeners
window.addEventListener("load", () => {
    currentTemplate = randomFromArray(templates);
    renderTemplate(currentTemplate);
    generate();
});
window.addEventListener("resize", generate);

// helpers
function randomFromArray(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}
