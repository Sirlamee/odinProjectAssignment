// console.log("Hello from JavaScript!");
const myLibrary = [];

function book(title, author, pages, hasRead) {
  this.id = crypto.randomUUID(); // generates a unique ID for each book
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.hasRead = hasRead;
}

book.prototype.toggleReadStatus = function () {
  this.hasRead = !this.hasRead;
};


function addBookToLibrary(title, author, pages, hasRead) {
  const newBook = new book(title, author, pages, hasRead);
  myLibrary.push(newBook);
}

addBookToLibrary("Atomic Habits", "James Clear", 320, true);
addBookToLibrary("The Hobbit", "J.R.R. Tolkien", 295, false);

console.log(myLibrary);

const libraryContainer = document.getElementById('library');

function displayBooks() {
  // Clear previous display
  libraryContainer.innerHTML = '';

  // Loop through all books
  myLibrary.forEach(book => {
    // Create a card for each book
    const bookCard = document.createElement('div');
    bookCard.classList.add('book-card');

    bookCard.setAttribute('data-id', book.id);

    // Add book details
    bookCard.innerHTML = `
      <h3>${book.title}</h3>
      <p><strong>Author:</strong> ${book.author}</p>
      <p><strong>Pages:</strong> ${book.pages}</p>
      <p><strong>Read:</strong> ${book.hasRead ? 'Yes' : 'No'}</p>
      <button class="toggleBtn">Toggle Read</button>
      <button class="removeBtn">Remove</button>
    `;

    // Append card to the library container
    libraryContainer.appendChild(bookCard);
  });

  const removeButtons = document.querySelectorAll('.removeBtn');
  removeButtons.forEach(button => {
    button.addEventListener('click', removeBook);
  });

  const toggleButtons = document.querySelectorAll('.toggleBtn');
  toggleButtons.forEach(button => {
    button.addEventListener('click', toggleReadStatus);
  });

}


addBookToLibrary("Atomic Habits", "James Clear", 320, true);
addBookToLibrary("The Hobbit", "J.R.R. Tolkien", 295, false);

displayBooks();


const newBookBtn = document.getElementById('newBookBtn');
const bookDialog = document.getElementById('bookDialog');
const closeDialog = document.getElementById('closeDialog');
const bookForm = document.getElementById('bookForm');

// Show the dialog when "+ New Book" is clicked
newBookBtn.addEventListener('click', () => {
  bookDialog.showModal();
});

// Close dialog when "Cancel" is clicked
closeDialog.addEventListener('click', () => {
  bookDialog.close();
});

// Handle form submission
bookForm.addEventListener('submit', (event) => {
  event.preventDefault(); // To avoid the form from refreshing the page

  // Get form values
  const title = document.getElementById('title').value;
  const author = document.getElementById('author').value;
  const pages = document.getElementById('pages').value;
  const hasRead = document.getElementById('hasRead').checked;

  // To add new book and refresh display
  addBookToLibrary(title, author, pages, hasRead);
  displayBooks();

  // Close form and reset
  bookForm.reset();
  bookDialog.close();
});

function removeBook(event) {
  const bookCard = event.target.closest('.book-card');
  const bookId = bookCard.getAttribute('data-id');

  const index = myLibrary.findIndex(book => book.id === bookId);
  if (index !== -1) {
    myLibrary.splice(index, 1);
    displayBooks();
  }
}

function toggleReadStatus(event) {
  const bookCard = event.target.closest('.book-card');
  const bookId = bookCard.getAttribute('data-id');

  // Find the book in the array
  const book = myLibrary.find(b => b.id === bookId);
  if (book) {
    book.toggleReadStatus(); // use the prototype method
  }

  displayBooks(); // re-render to show updated read status
}



