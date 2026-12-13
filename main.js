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
addBookToLibrary("two", "fero", 55, false);
console.log(myLibrary);
