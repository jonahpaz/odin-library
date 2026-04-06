class Book {
    constructor(data) {
        this.title = data.title;
        this.author = data.author;
        this.year = data.year;
        this.pages = data.pages;
        this.status = data.status;
        this.id = crypto.randomUUID();
        Book.library.set(this.id, this);
        Book.updateStorage();
    }
    toggleStatus() {
        this.status = this.status === 'yes' ? 'no' : 'yes';
    }
    static library = new Map();
    static default = new Map();
    static updateStorage() {
        const storage = [...Book.library.values()];
        localStorage.setItem('library', JSON.stringify(storage));
    }
}


const dialog = document.querySelector('.dialog');
const form = document.querySelector('.form');

const titleInput = document.getElementById('title-input');
const authorInput = document.getElementById('author-input');
const yearInput = document.getElementById('year-input');
const pagesInput = document.getElementById('pages-input');
const noStatus = document.getElementById('no-status');
const yesStatus = document.getElementById('yes-status');

const openDiaB = document.getElementById('open-dia-b');
const addDiaB = document.getElementById('add-dia-b');
const cancelDiaB = document.getElementById('cancel-dia-b');

const container = document.querySelector('.container');

titleInput.addEventListener('input', validate);
authorInput.addEventListener('input', validate);
yearInput.addEventListener('input', validate);
pagesInput.addEventListener('input', validate);

function validate(event, input) {
    input = event ? event.target : input;
    input.setCustomValidity('');
    let valid = input.validity.valid;
    if (!valid) {
        let hint;
        switch (input.id) {
            case 'title-input':
                hint = 'You should  provide a title.';
                break;
            case 'author-input':
                hint = 'The author name must be filled.';
                break;
                case 'year-input':
                hint = `You year should be a number of 1 to 4 digits long.
                If necessary, add B.C. at the end.`;
                break;
                case 'pages-input': 
                hint = `The book should have a minimum of ${input.min} pages.`;
                break;
        }
        input.setCustomValidity(hint);
        input.reportValidity();
    }
    return valid;
}
function validFormSubmission() {
    let valid;
    valid = validate(undefined, titleInput);
    valid = validate(undefined, authorInput);
    valid = validate(undefined, yearInput);
    valid = validate(undefined, pagesInput);
    return valid;
}

openDiaB.addEventListener('click', function() {
    dialog.showModal();
});
cancelDiaB.addEventListener('click', function(event) {
    event.preventDefault();
    dialog.close();
    form.reset();
})

addDiaB.addEventListener('click', createNewCard);
function createNewCard(event) {
    if (!validFormSubmission()) return;
    
    event.preventDefault();
    const title = titleInput.value;
    const author = authorInput.value;
    const year = yearInput.value;    
    const pages = yearInput.input;
    const status = document.querySelector('[name="status-input"]:checked').value;
    const data = {title, author, year, pages, status}
    const book = new Book(data);
    createCard(book);
    form.reset();
    dialog.close();
}
function createCard(book) {
    const card = document.createElement('div');
    container.appendChild(card);
    card.dataset.id = book.id;
    card.classList.add('card');


    const title = document.createElement('div');
    card.appendChild(title);
    title.classList.add('title');

        const h3 = document.createElement('h3');
        title.appendChild(h3);
        h3.textContent = book.title; //text shown

    const author = document.createElement('div');
    card.appendChild(author);
    author.classList.add('author');
    author.textContent = book.author; //text shown

    const year = document.createElement('div');
    card.appendChild(year);
    year.classList.add('year');
    year.textContent = book.year; //text shown

    const pages = document.createElement('div');
    card.appendChild(pages);
    pages.classList.add('pages');
    pages.textContent = `${book.pages} pages`; //text shown

    const buttons = document.createElement('div');
    card.appendChild(buttons);
    buttons.classList.add('buttons');

        const removeB = document.createElement('button');
        buttons.appendChild(removeB);
        removeB.classList.add('remove-b');
        removeB.textContent = 'remove'; //text shown
        removeB.addEventListener('click', (event) => {
            const cardBook = event.target.parentElement.parentElement;
            Book.library.delete(cardBook.dataset.id);
            Book.updateStorage();
            cardBook.classList.add('is-removing');
            console.log(cardBook.classList)
            setTimeout(() => {
                cardBook.remove();
                cardBook.classList.remove('is-removing');
            }, 250);
        })

        const label = document.createElement('label');
        buttons.appendChild(label);
        
            const statusCheckbox = document.createElement('input');
            label.appendChild(statusCheckbox);
            statusCheckbox.type = 'checkbox';
            statusCheckbox.checked = book.status === 'yes' ? true : false; //status shown
            statusCheckbox.addEventListener('change', () => {
                book.toggleStatus();
                Book.updateStorage();
            })
            const span = document.createElement('span');
            label.appendChild(span);   
            span.textContent = 'read'; //text shown
}

const storage = localStorage.getItem('library');
if (!storage) {
    const perfume = new Book ({
        title: 'Perfume: The Story of a Murderer', 
        author: 'Patrick Süskind', 
        year: 1985, 
        pages: 263, 
        status: 'yes',
    });
    Book.default.set(perfume.id, perfume);
    const shining = new Book ({
        title: 'The Shining', 
        author: 'Stephen King', 
        year: 1977, 
        pages: 497, 
        status: 'yes',
    });
    Book.default.set(shining.id, shining);
    const dexter = new Book ({
        title: 'The Case of Charles Dexter Ward', 
        author: 'H.P. Lovecraft', 
        year: 1941, 
        pages: 128, 
        status: 'yes',
    });
    Book.default.set(dexter.id, dexter);
    Book.library.values().forEach((book) => createCard(book));
    const defaultBooks = [...Book.default.values()];
    localStorage.setItem('default', JSON.stringify(defaultBooks));
} else {
    const library = JSON.parse(storage);
    for (const book of library) {
        Object.setPrototypeOf(book, Book.prototype);
        Book.library.set(book.id, book);
        createCard(book);
    }
    const defaultStorage = localStorage.getItem('default');
    const defaultBooks = JSON.parse(defaultStorage);
    for (const book of defaultBooks) {
        Object.setPrototypeOf(book, Book.prototype);
        Book.default.set(book.id, book);
        console.log(Book.default)
    }
}

const restoreButton = document.querySelector('#restore');
restoreButton.addEventListener('click', restoreDefaultBooks);
function restoreDefaultBooks() {
    for (const book of Book.default.values()) {
        if (!document.querySelector(`[data-id="${book.id}"]`)) {
            Book.library.set(book.id, book);
            Book.updateStorage();
            createCard(book);
        }
    }
}