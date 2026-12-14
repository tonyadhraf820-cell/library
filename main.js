const container = document.querySelector(".container");
const dialog = document.querySelector("dialog");
const newBook = document.querySelector(".newBook");
const form = document.querySelector("form");
let myLibrary = [];

container.addEventListener("click", function (event) {
  if (event.target.classList.contains("remove")) {
    const bookId = event.target.closest("[data-id]").dataset.id;
    myLibrary = myLibrary.filter((book) => book.id !== bookId);
    displayBooks(myLibrary);
  }
  if (event.target.classList.contains("readStatus")) {
    const bookId = event.target.closest("[data-id]").dataset.id;
    const wantedBook = myLibrary.find((book) => book.id === bookId);
    wantedBook.toggleReadStatus();
    displayBooks(myLibrary);
  }
});
function Book(title, author, numberOfPages, read) {
  // the constructor...
  this.id = crypto.randomUUID();
  this.title = title;
  this.author = author;
  this.numberOfPages = numberOfPages;
  this.read = read;
}

Book.prototype.toggleReadStatus = function () {
  if (this.read == "unread") this.read = "read";
  else this.read = "unread";
};

function addBookToLibrary(title, author, numberOfPages, read) {
  // take params, create a book then store it in the array
  const newBook = new Book(title, author, numberOfPages, read);
  myLibrary.push(newBook);
}

function displayBooks(library) {
  container.replaceChildren();
  library = myLibrary;

  for (let i = 0; i < library.length; i++) {
    const remove = document.createElement("button");
    remove.classList.add("remove");
    remove.textContent = "Remove";

    const book = document.createElement("div");
    book.dataset.id = library[i].id;

    const title = document.createElement("h3");
    title.textContent = library[i].title;
    title.classList.add("title");

    const author = document.createElement("h4");
    author.textContent = library[i].author;
    author.classList.add("author");

    const numberOfPages = document.createElement("h4");
    numberOfPages.textContent = library[i].numberOfPages;
    numberOfPages.classList.add("numberOfPages");

    const read = library[i].read;
    const readStatus = document.createElement("button");
    readStatus.classList.add("readStatus");
    if (read == "unread") readStatus.textContent = "Read";
    else readStatus.textContent = "Unread";
    book.append(title, author, numberOfPages, read, readStatus, remove);

    container.append(book);
  }
}

newBook.addEventListener("click", function () {
  dialog.showModal();
});

form.addEventListener("submit", function (event) {
  event.preventDefault();
  const titleInput = document.querySelector("#title").value;
  const authorInput = document.querySelector("#author").value;
  const numberOfPagesInput = document.querySelector("#pagesNumber").value;
  const readInput = document.querySelector(
    "input[name='readStatus']:checked",
  ).value;
  addBookToLibrary(titleInput, authorInput, numberOfPagesInput, readInput);
  displayBooks(myLibrary);
  form.reset();
  dialog.close();
});

addBookToLibrary("two", "fero", 55, "unread");
displayBooks(myLibrary);
