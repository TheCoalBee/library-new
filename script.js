let myLibrary = [];
const newBookBtn = document.getElementById('new-book-btn');

function Book(author, title, pages, read) {
    this.author = author;
    this.title = title;
    this.pages = pages;
    this.read = read;
    this.id = Math.floor(100 + Math.random() * 900);
}

function addBookToLibrary() {
    const book = new Book("Author", "Title", "Pages", "Read");
    myLibrary.push(book);
}

newBookBtn.addEventListener('click', () => {
    
})




addBookToLibrary();
addBookToLibrary();
addBookToLibrary();
addBookToLibrary();
addBookToLibrary();
console.table(myLibrary);