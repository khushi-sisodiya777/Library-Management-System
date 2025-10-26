// Navigation handler
function showSection(sectionId) {
  document.querySelectorAll("main section").forEach((sec) => sec.classList.add("hidden"));
  document.getElementById(sectionId).classList.remove("hidden");

  document.querySelectorAll("nav a").forEach((link) => link.classList.remove("active"));
  if (sectionId === "homeSection") document.getElementById("homeLink").classList.add("active");
  if (sectionId === "booksSection") document.getElementById("booksLink").classList.add("active");
  if (sectionId === "addSection") document.getElementById("addLink").classList.add("active");
  if (sectionId === "aboutSection") document.getElementById("aboutLink").classList.add("active");

  if (sectionId === "booksSection") displayBooks();
}

// Link navigation
document.getElementById("homeLink").onclick = () => showSection("homeSection");
document.getElementById("booksLink").onclick = () => showSection("booksSection");
document.getElementById("addLink").onclick = () => showSection("addSection");
document.getElementById("aboutLink").onclick = () => showSection("aboutSection");

// LocalStorage setup
let books = JSON.parse(localStorage.getItem("books")) || [];

const addBookForm = document.getElementById("addBookForm");
if (addBookForm) {
  addBookForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.getElementById("title").value.trim();
    const author = document.getElementById("author").value.trim();
    const isbn = document.getElementById("isbn").value.trim();

    if (title && author && isbn) {
      books.push({ title, author, isbn });
      localStorage.setItem("books", JSON.stringify(books));
      alert("✅ Book added successfully!");
      addBookForm.reset();
      showSection("booksSection");
      displayBooks();
    } else {
      alert("⚠️ Please fill in all fields!");
    }
  });
}

function displayBooks() {
  const bookList = document.getElementById("bookList");
  if (!bookList) return;
  bookList.innerHTML = "";
  books.forEach((book, index) => {
    const row = `
      <tr>
        <td>${book.title}</td>
        <td>${book.author}</td>
        <td>${book.isbn}</td>
        <td><button class="btn" onclick="deleteBook(${index})">Delete</button></td>
      </tr>`;
    bookList.innerHTML += row;
  });
}

function deleteBook(index) {
  if (confirm("Are you sure you want to delete this book?")) {
    books.splice(index, 1);
    localStorage.setItem("books", JSON.stringify(books));
    displayBooks();
  }
}

function searchBook() {
  const query = document.getElementById("searchBox").value.toLowerCase();
  const rows = document.querySelectorAll("#booksTable tbody tr");
  rows.forEach((row) => {
    const title = row.children[0].textContent.toLowerCase();
    const author = row.children[1].textContent.toLowerCase();
    row.style.display = title.includes(query) || author.includes(query) ? "" : "none";
  });
}

// Default section
showSection("homeSection");
