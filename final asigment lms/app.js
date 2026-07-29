// Input Fields

let title = document.getElementById("title");
let author = document.getElementById("author");
let category = document.getElementById("category");
let isbn = document.getElementById("isbn");
let year = document.getElementById("year");
let status = document.getElementById("status");
let search = document.getElementById("search");
let totalBooks = document.getElementById("totalBooks");
let addBtn = document.getElementById("addBtn");
let bookList = document.getElementById("bookList");

// Variables

let books = [];
let editIndex = -1;

// LocalStorage

if (localStorage.getItem("books")) {
    books = JSON.parse(localStorage.getItem("books"));
}

displayBooks();

// Button Event

addBtn.addEventListener("click", addBook);

// Add / Update Book

function addBook() {

    if (
        title.value.trim() === "" ||
        author.value.trim() === "" ||
        category.value.trim() === "" ||
        isbn.value.trim() === "" ||
        year.value.trim() === "" ||
        status.value.trim() === ""
    ) {
        alert("Please fill all the requeriment.");
        return;
    }

    let book = {
        title: title.value,
        author: author.value,
        category: category.value,
        isbn: isbn.value,
        year: year.value,
        status: status.value
    };

    // Add New Book
    if (editIndex === -1) {

        books.push(book);

    }
    // Update Book
    else {

        books[editIndex] = book;

        editIndex = -1;

        addBtn.innerText = "Add Book";

    }

    localStorage.setItem("books", JSON.stringify(books));

    displayBooks();

    clearInputs();
}

// Display Books


function displayBooks() {

    bookList.innerHTML = "";

    for (let i = 0; i < books.length; i++) {

        bookList.innerHTML += `
        <tr>
            <td>${books[i].title}</td>
            <td>${books[i].author}</td>
            <td>${books[i].category}</td>
            <td>${books[i].isbn}</td>
            <td>${books[i].year}</td>
            <td>${books[i].status}</td>

            <td>
                <button class="edit-btn" onclick="editBook(${i})">Edit</button>
                <button class="delete-btn" onclick="deleteBook(${i})">Delete</button>
            </td>
        </tr>
        `;
    }

    totalBooks.innerText = books.length;

}
//search

function searchBook() {

    let value = search.value.toLowerCase();

    bookList.innerHTML = "";

    for (let i = 0; i < books.length; i++) {

        if (
            books[i].title.toLowerCase().includes(value) ||
            books[i].author.toLowerCase().includes(value) ||
            books[i].category.toLowerCase().includes(value) ||
            books[i].isbn.toLowerCase().includes(value)
        ) {

            bookList.innerHTML += `
            <tr>
                <td>${books[i].title}</td>
                <td>${books[i].author}</td>
                <td>${books[i].category}</td>
                <td>${books[i].isbn}</td>
                <td>${books[i].year}</td>
                <td>${books[i].status}</td>

                <td>
                    <button class="edit-btn" onclick="editBook(${i})">Edit</button>
                    <button class="delete-btn" onclick="deleteBook(${i})">Delete</button>
                </td>
            </tr>
            `;
        }
    }

}
// Edit Book


function editBook(index) {

    title.value = books[index].title;
    author.value = books[index].author;
    category.value = books[index].category;
    isbn.value = books[index].isbn;
    year.value = books[index].year;
    status.value = books[index].status;

    editIndex = index;

    addBtn.innerText = "Update Book";

}
// Delete Book

function deleteBook(index) {

    let check = confirm("Are u sure to delete this book?");

    if (check) {

        books.splice(index, 1);

        localStorage.setItem("books", JSON.stringify(books));

        displayBooks();

        clearInputs();

        editIndex = -1;

        addBtn.innerText = "Add New Book";

    }

}

// Clear Inputs

function clearInputs() {

    title.value = "";
    author.value = "";
    category.value = "";
    isbn.value = "";
    year.value = "";
    status.value = "";

}
