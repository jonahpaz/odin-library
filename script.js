const myLibrary = [];

// function Book(title, author, year, pages, status) {
//     this.title = title;
//     this.author = author;
//     this.year = year;
//     this.pages = pages;
//     this.status = status;
//     this.idNumber = crypto.randomUUID();
// }
// Book.prototype.toggleStatus = function() {
//     this.status = !this.status;
// }
//Odin Project Update:  Refactor the constructor function to a Class

class Book {
    constructor(title, author, year, pages, status) {
        this.title = title;
        this.author = author;
        this.year = year;
        this.pages = pages;
        this.status = status;
        this.idNumber = crypto.randomUUID();
    }
    toggleStatus() {
        this.status = !this.status;
    }
}


function addBookToLybrary (title, author, year, pages, status) {
    let book = new Book(title, author, year, pages, status);
    myLibrary.push(book);
}

const dialog = document.querySelector(".dialog");
const form = document.querySelector(".form");

const titleInput = document.getElementById("title-input");
const authorInput = document.getElementById("author-input");
const yearInput = document.getElementById("year-input");
const pagesInput = document.getElementById("pages-input");
const noStatus = document.getElementById("no-status");
const yesStatus = document.getElementById("yes-status");

const openDiaB = document.getElementById("open-dia-b");
const addDiaB = document.getElementById("add-dia-b");
const cancelDiaB = document.getElementById("cancel-dia-b");

const container = document.querySelector(".container");


openDiaB.addEventListener("click", function() {
    dialog.showModal();
});
cancelDiaB.addEventListener("click", function(event) {
    event.preventDefault();
    dialog.close();
    form.reset();
})

addDiaB.addEventListener("click", createNewCard);

function createNewCard(event) {
    event.preventDefault();
    let title = titleInput.value;
    let author = authorInput.value;
    let year;
    if (/^(\d{1,4}( B\.C\.)?)$/.test(yearInput.value)) {year = +yearInput.value};    
    let pages;
    /^\d{2,4}$/.test(pagesInput.value) ? pages = +pagesInput.value : pages = "";
    let status = yesStatus.checked;
    let book = new Book(title, author, year, pages, status);
    if (title && author && year && pages) {
        addBookToLybrary(title, author, year, pages, status);
        createCard(book);
        form.reset();
        dialog.close();
    }
}

function createCard(book) {
    const card = document.createElement("div");
        card.classList.add("card");
        container.appendChild(card);



    const title = document.createElement("div");
        title.classList.add("title");
        card.appendChild(title);

        const h3 = document.createElement("h3");
            h3.textContent = book.title; //text shown
            title.appendChild(h3);


    const author = document.createElement("div");
        author.classList.add("author");
        author.textContent = book.author; //text shown
        card.appendChild(author);


    const year = document.createElement("div");
        year.classList.add("year");
        year.textContent = book.year; //text shown
        card.appendChild(year);


    const pages = document.createElement("div");
        pages.classList.add("pages");
        pages.textContent = `${book.pages} pages`; //text shown
        card.appendChild(pages);


    const buttons = document.createElement("div");
        buttons.classList.add("buttons");
        card.appendChild(buttons);

        const removeB = document.createElement("button");
            removeB.classList.add("remove-b");
            removeB.textContent = "remove"; //text shown
            buttons.appendChild(removeB);
            removeB.addEventListener("click", (event) => {
                event.target.parentElement.parentElement.remove();
                const index = myLibrary[book];
                myLibrary.splice(index, 1);
            })

        const label = document.createElement("label");
            buttons.appendChild(label);
         
            const inputCB = document.createElement("input");
                inputCB.type = "checkbox";
                label.appendChild(inputCB);
                inputCB.checked = book.status; //status shown
                inputCB.addEventListener("change", () => {
                    book.toggleStatus();
                })
            const span = document.createElement("span");
                span.textContent = "read"; //text shown
                label.appendChild(span);   
}


addBookToLybrary("Perfume: The Story of a Murderer", "Patrick Süskind", 1985, 263, true);
addBookToLybrary("The Shining", "Stephen King", 1977, 497, true);
addBookToLybrary("The Case of Charles Dexter Ward", "H.P. Lovecraft", 1941, 128, true)
myLibrary.forEach((book) => createCard(book));