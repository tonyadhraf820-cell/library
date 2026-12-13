const container = document.querySelector(".container");

const myLibrary = [
  {
    title: "one",
    author: "rocky",
    numberOfPages: 50,
    read: true,
  },
];

function Book(title, author, numberOfPages, read) {
  // the constructor...
  this.title = title;
  this.author = author;
  this.numberOfPages = numberOfPages;
  this.read = read;
}

function addBookToLibrary(title, author, numberOfPages, read) {
  // take params, create a book then store it in the array

  const newBook = new Book(title, author, numberOfPages, read);
  myLibrary.push(newBook);
}

function displayBooks(library) {
  library = myLibrary;
  for (let i = 0; i < library.length; i++) {
    const book = document.createElement("div");
    const title = document.createElement("h3");
    title.textContent = library[i].title;
    title.classList.add("title");
    const author = document.createElement("h4");
    author.textContent = library[i].author;
    author.classList.add("author");
    const numberOfPages = document.createElement("h4");
    numberOfPages.textContent = library[i].numberOfPages;
    numberOfPages.classList.add("numberOfPages");
    let read = library[i].read;
    book.append(title, author, numberOfPages, read);
    container.append(book);
  }
}
addBookToLibrary("two", "fero", 55, false);
displayBooks(myLibrary);
