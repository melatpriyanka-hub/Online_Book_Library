
/* ==========================================
   BOOKNEST - ONLINE BOOK LIBRARY
========================================== */

// Book collection
const books = [
    {
        id: 1,
        title: "The Alchemist",
        author: "Paulo Coelho",
        category: "Fiction",
        image: "https://covers.openlibrary.org/b/isbn/9780062315007-L.jpg",
        description: "A magical story about following your dreams and discovering your personal legend."
    },
    {
        id: 2,
        title: "Atomic Habits",
        author: "James Clear",
        category: "Self-Help",
        image: "https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg",
        description: "A practical guide to building good habits, breaking bad ones and making small changes that lead to remarkable results."
    },
    {
        id: 3,
        title: "Rich Dad Poor Dad",
        author: "Robert Kiyosaki",
        category: "Self-Help",
        image: "https://covers.openlibrary.org/b/isbn/9781612680194-L.jpg",
        description: "Learn the differences between traditional financial thinking and building financial independence."
    },
    {
        id: 4,
        title: "Clean Code",
        author: "Robert C. Martin",
        category: "Technology",
        image: "https://covers.openlibrary.org/b/isbn/9780132350884-L.jpg",
        description: "A guide to writing readable, maintainable and professional software code."
    },
    {
        id: 5,
        title: "The Psychology of Money",
        author: "Morgan Housel",
        category: "Self-Help",
        image: "https://covers.openlibrary.org/b/isbn/9780857197689-L.jpg",
        description: "Explore how people think about money, wealth, risk and financial decisions."
    },
    {
        id: 6,
        title: "Harry Potter",
        author: "J.K. Rowling",
        category: "Fantasy",
        image: "https://covers.openlibrary.org/b/isbn/9780747532699-L.jpg",
        description: "A young wizard discovers a magical world, friendship, courage and adventure."
    },
    {
        id: 7,
        title: "Brief Answers to the Big Questions",
        author: "Stephen Hawking",
        category: "Science",
        image: "https://covers.openlibrary.org/b/isbn/9781473695986-L.jpg",
        description: "Stephen Hawking explores some of the biggest questions about the universe and humanity."
    },
    {
        id: 8,
        title: "Wings of Fire",
        author: "A.P.J. Abdul Kalam",
        category: "Biography",
        image: "https://covers.openlibrary.org/b/isbn/9788173711466-L.jpg",
        description: "The inspiring autobiography of India's former president and aerospace scientist."
    },
    {
        id: 9,
        title: "Think and Grow Rich",
        author: "Napoleon Hill",
        category: "Self-Help",
        image: "https://covers.openlibrary.org/b/isbn/9781585424337-L.jpg",
        description: "Classic principles of success, ambition, persistence and personal achievement."
    },
    {
        id: 10,
        title: "The Hobbit",
        author: "J.R.R. Tolkien",
        category: "Fantasy",
        image: "https://covers.openlibrary.org/b/isbn/9780547928227-L.jpg",
        description: "Bilbo Baggins embarks on an unexpected adventure through a magical world."
    },
    {
        id: 11,
        title: "Introduction to Algorithms",
        author: "Thomas H. Cormen",
        category: "Technology",
        image: "https://covers.openlibrary.org/b/isbn/9780262046305-L.jpg",
        description: "A comprehensive textbook on algorithms, problem-solving and computer science."
    },
    {
        id: 12,
        title: "Cosmos",
        author: "Carl Sagan",
        category: "Science",
        image: "https://covers.openlibrary.org/b/isbn/9780345539434-L.jpg",
        description: "Explore the universe, science, astronomy and humanity's place in the cosmos."
    }
];

// User library data
let savedBooks = JSON.parse(localStorage.getItem("booknest_saved")) || [];
let completedBooks = JSON.parse(localStorage.getItem("booknest_read")) || [];

let currentFilter = "all";

// DOM Elements
const bookGrid = document.getElementById("book-grid");
const searchInput = document.getElementById("search-input");
const categoryFilter = document.getElementById("category-filter");
const emptyState = document.getElementById("empty-state");
const modal = document.getElementById("book-modal");
const modalDetails = document.getElementById("modal-details");


// ==========================================
// DISPLAY BOOKS
// ==========================================

function displayBooks() {

    const searchText = searchInput.value.toLowerCase().trim();
    const selectedCategory = categoryFilter.value;

    let filteredBooks = books.filter(book => {

        const matchesSearch =
            book.title.toLowerCase().includes(searchText) ||
            book.author.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "All" ||
            book.category === selectedCategory;

        let matchesStatus = true;

        if (currentFilter === "saved") {
            matchesStatus = savedBooks.includes(book.id);
        }

        if (currentFilter === "read") {
            matchesStatus = completedBooks.includes(book.id);
        }

        if (currentFilter === "unread") {
            matchesStatus = !completedBooks.includes(book.id);
        }

        return matchesSearch && matchesCategory && matchesStatus;
    });

    bookGrid.innerHTML = "";

    if (filteredBooks.length === 0) {
        emptyState.style.display = "block";
        bookGrid.style.display = "none";
    } else {
        emptyState.style.display = "none";
        bookGrid.style.display = "grid";
    }

    filteredBooks.forEach(book => {

        const isSaved = savedBooks.includes(book.id);
        const isRead = completedBooks.includes(book.id);

        const card = document.createElement("div");
        card.className = "book-card";

        card.innerHTML = `
            <div class="book-cover">
                <img src="${book.image}"
                     alt="${book.title} cover"
                     onerror="this.onerror=null;this.src='https://placehold.co/400x600/edf5ef/287a5b?text=Book+Cover';">

                <span class="category-tag">${book.category}</span>
            </div>

            <div class="book-info">
                <h3>${book.title}</h3>
                <p class="book-author">by ${book.author}</p>

                <span class="book-status">
                    ${isRead ? "Completed" : "Want to Read"}
                </span>

                <div class="book-actions">
                    <button class="${isSaved ? "saved-btn" : ""}"
                            onclick="toggleSave(${book.id})">
                        <i class="fa-solid ${isSaved ? "fa-bookmark" : "fa-bookmark"}"></i>
                        ${isSaved ? "Saved" : "Save"}
                    </button>

                    <button class="details-btn"
                            onclick="showDetails(${book.id})">
                        Details
                    </button>
                </div>
            </div>
        `;

        bookGrid.appendChild(card);
    });

    updateStats();
}


// ==========================================
// SAVE / REMOVE BOOK
// ==========================================

function toggleSave(bookId) {

    if (savedBooks.includes(bookId)) {
        savedBooks = savedBooks.filter(id => id !== bookId);
    } else {
        savedBooks.push(bookId);
    }

    localStorage.setItem("booknest_saved", JSON.stringify(savedBooks));

    displayBooks();
}


// ==========================================
// MARK AS READ / UNREAD
// ==========================================

function toggleRead(bookId) {

    if (completedBooks.includes(bookId)) {
        completedBooks = completedBooks.filter(id => id !== bookId);
    } else {
        completedBooks.push(bookId);
    }

    localStorage.setItem("booknest_read", JSON.stringify(completedBooks));

    displayBooks();
}


// ==========================================
// BOOK DETAILS
// ==========================================

function showDetails(bookId) {

    const book = books.find(book => book.id === bookId);

    if (!book) return;

    const isSaved = savedBooks.includes(book.id);
    const isRead = completedBooks.includes(book.id);

    modalDetails.innerHTML = `
        <div class="modal-book">

            <img src="${book.image}"
                 alt="${book.title}"
                 onerror="this.onerror=null;this.src='https://placehold.co/400x600/edf5ef/287a5b?text=Book+Cover';">

            <div class="modal-book-info">

                <h2>${book.title}</h2>

                <p><strong>Author:</strong> ${book.author}</p>

                <p class="modal-category">
                    ${book.category}
                </p>

                <p>${book.description}</p>

                <p>
                    <strong>Reading Status:</strong>
                    ${isRead ? "Completed" : "Want to Read"}
                </p>

                <button onclick="toggleSave(${book.id});showDetails(${book.id})">
                    ${isSaved ? "Remove from My Library" : "Add to My Library"}
                </button>

                <button onclick="toggleRead(${book.id});showDetails(${book.id})">
                    ${isRead ? "Mark as Unread" : "Mark as Completed"}
                </button>

            </div>
        </div>
    `;

    modal.classList.add("show");
}


// ==========================================
// CLOSE MODAL
// ==========================================

function closeModal() {
    modal.classList.remove("show");
}

modal.addEventListener("click", function(event) {
    if (event.target === modal) {
        closeModal();
    }
});

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closeModal();
    }
});


// ==========================================
// FILTER BUTTONS
// ==========================================

document.querySelectorAll(".filter-btn").forEach(button => {

    button.addEventListener("click", function() {

        document.querySelectorAll(".filter-btn").forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        currentFilter = this.dataset.filter;

        displayBooks();
    });
});


// ==========================================
// SEARCH AND CATEGORY FILTER
// ==========================================

searchInput.addEventListener("input", displayBooks);

categoryFilter.addEventListener("change", displayBooks);


// ==========================================
// MY LIBRARY NAVIGATION
// ==========================================

function showLibrary() {

    currentFilter = "saved";

    document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    const savedFilterButton = document.querySelector('[data-filter="saved"]');

    if (savedFilterButton) {
        savedFilterButton.classList.add("active");
    }

    searchInput.value = "";
    categoryFilter.value = "All";

    displayBooks();

    document.getElementById("books").scrollIntoView({
        behavior: "smooth"
    });
}


// ==========================================
// STATISTICS
// ==========================================

function updateStats() {

    document.getElementById("total-books").textContent = books.length;

    document.getElementById("saved-books").textContent = savedBooks.length;

    document.getElementById("read-books").textContent = completedBooks.length;
}


// ==========================================
// NAVIGATION LINKS
// ==========================================

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", function() {

        document.querySelectorAll(".nav-links a").forEach(navLink => {
            navLink.classList.remove("active");
        });

        this.classList.add("active");
    });
});


// ==========================================
// INITIALIZE WEBSITE
// ==========================================

displayBooks();
