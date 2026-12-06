
// Default Flashcards
let defaultFlashcards = [
    {
        question: "What is Python?",
        answer: "Python is a high-level programming language."
    },
    {
        question: "What is Java?",
        answer: "Java is an object-oriented programming language."
    },
    {
        question: "What is HTML?",
        answer: "HTML is used to structure web pages."
    }
];

// Load saved flashcards from Local Storage
let savedCards = localStorage.getItem("flashcards");

let flashcards = savedCards
    ? JSON.parse(savedCards)
    : defaultFlashcards;

let currentIndex = 0;

// Get HTML elements
const question = document.getElementById("question");
const answer = document.getElementById("answer");
const showBtn = document.getElementById("showBtn");
const counter = document.getElementById("counter");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const newQuestion = document.getElementById("newQuestion");
const newAnswer = document.getElementById("newAnswer");
const addBtn = document.getElementById("addBtn");

const editBtn = document.getElementById("editBtn");
const deleteBtn = document.getElementById("deleteBtn");


// Save flashcards in Local Storage
function saveFlashcards() {
    localStorage.setItem("flashcards", JSON.stringify(flashcards));
}


// Display current flashcard
function displayCard() {

    question.textContent = flashcards[currentIndex].question;
    answer.textContent = flashcards[currentIndex].answer;

    answer.classList.add("hidden");
    showBtn.textContent = "Show Answer";

    counter.textContent =
        (currentIndex + 1) + " / " + flashcards.length;

    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex === flashcards.length - 1;
}


// Show or Hide Answer
showBtn.addEventListener("click", function() {

    answer.classList.toggle("hidden");

    if (answer.classList.contains("hidden")) {
        showBtn.textContent = "Show Answer";
    } else {
        showBtn.textContent = "Hide Answer";
    }

});


// Next Flashcard
nextBtn.addEventListener("click", function() {

    if (currentIndex < flashcards.length - 1) {
        currentIndex++;
        displayCard();
    }

});


// Previous Flashcard
prevBtn.addEventListener("click", function() {

    if (currentIndex > 0) {
        currentIndex--;
        displayCard();
    }

});


// Add New Flashcard
addBtn.addEventListener("click", function() {

    let q = newQuestion.value.trim();
    let a = newAnswer.value.trim();

    if (q === "" || a === "") {
        alert("Please enter both question and answer!");
        return;
    }

    flashcards.push({
        question: q,
        answer: a
    });

    currentIndex = flashcards.length - 1;

    saveFlashcards();

    newQuestion.value = "";
    newAnswer.value = "";

    displayCard();

    alert("Flashcard added successfully!");

});


// Edit Flashcard
editBtn.addEventListener("click", function() {

    let q = prompt(
        "Edit Question:",
        flashcards[currentIndex].question
    );

    if (q === null) {
        return;
    }

    if (q.trim() === "") {
        alert("Question cannot be empty!");
        return;
    }

    let a = prompt(
        "Edit Answer:",
        flashcards[currentIndex].answer
    );

    if (a === null) {
        return;
    }

    if (a.trim() === "") {
        alert("Answer cannot be empty!");
        return;
    }

    flashcards[currentIndex].question = q.trim();
    flashcards[currentIndex].answer = a.trim();

    saveFlashcards();

    displayCard();

    alert("Flashcard updated successfully!");

});


// Delete Flashcard
deleteBtn.addEventListener("click", function() {

    if (flashcards.length === 1) {
        alert("At least one flashcard must be available!");
        return;
    }

    let confirmDelete = confirm(
        "Are you sure you want to delete this flashcard?"
    );

    if (confirmDelete) {

        flashcards.splice(currentIndex, 1);

        if (currentIndex >= flashcards.length) {
            currentIndex = flashcards.length - 1;
        }

        saveFlashcards();

        displayCard();

        alert("Flashcard deleted successfully!");

    }

});


// Initial Display
displayCard();
