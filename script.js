let books = JSON.parse(localStorage.getItem("books")) || [];
let history = JSON.parse(localStorage.getItem("history")) || [];

const bookList = document.getElementById("bookList");
const historyList = document.getElementById("historyList");
const categoryFilter = document.getElementById("categoryFilter");

function saveData() {
  localStorage.setItem("books", JSON.stringify(books));
  localStorage.setItem("history", JSON.stringify(history));
}

function addBook() {
  const title = document.getElementById("title").value;
  const author = document.getElementById("author").value;
  const category = document.getElementById("category").value;

  if (!title || !author || !category) {
    alert("Please fill all fields");
    return;
  }

  books.push({
    id: Date.now(),
    title,
    author,
    category,
    borrowed: false
  });

  saveData();
  updateCategoryFilter();
  renderBooks();
}

function renderBooks() {
  bookList.innerHTML = "";
  const searchText = document.getElementById("search").value.toLowerCase();
  const selectedCategory = categoryFilter.value;

  books
    .filter(book =>
      book.title.toLowerCase().includes(searchText) &&
      (selectedCategory === "all" || book.category === selectedCategory)
    )
    .forEach(book => {
      const div = document.createElement("div");
      div.className = "book";

      div.innerHTML = `
        <strong>${book.title}</strong> by ${book.author}
        <span class="${book.borrowed ? 'borrowed' : ''}">
          (${book.category}) ${book.borrowed ? '- Borrowed' : ''}
        </span>
        <button onclick="toggleBorrow(${book.id})">
          ${book.borrowed ? "Return" : "Borrow"}
        </button>
      `;

      bookList.appendChild(div);
    });
}

function toggleBorrow(id) {
  const book = books.find(b => b.id === id);
  book.borrowed = !book.borrowed;

  history.push({
    title: book.title,
    action: book.borrowed ? "Borrowed" : "Returned",
    date: new Date().toLocaleString()
  });

  saveData();
  renderBooks();
  renderHistory();
}

function renderHistory() {
  historyList.innerHTML = "";
  history.slice().reverse().forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.title} - ${item.action} on ${item.date}`;
    historyList.appendChild(li);
  });
}

function updateCategoryFilter() {
  const categories = [...new Set(books.map(b => b.category))];
  categoryFilter.innerHTML = `<option value="all">All Categories</option>`;
  categories.forEach(cat => {
    const option = document.createElement("option");
    option.value = cat;
    option.textContent = cat;
    categoryFilter.appendChild(option);
  });
}

document.getElementById("search").addEventListener("input", renderBooks);
categoryFilter.addEventListener("change", renderBooks);

updateCategoryFilter();
renderBooks();
renderHistory();
