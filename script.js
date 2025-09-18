const titleInput = document.getElementById('title');
const authorInput = document.getElementById('author');
const progressInput = document.getElementById('progress');
const bookList = document.getElementById('bookList');
let editMode = false;

function getBooks() {
  return JSON.parse(localStorage.getItem('books') || '[]');
}

function saveBook() {
  const title = titleInput.value.trim();
  const author = authorInput.value.trim();
  const progress = progressInput.value.trim();
  if (!title || !author || !progress) return;

  const books = getBooks();
  books.push({ title, author, progress });
  localStorage.setItem('books', JSON.stringify(books));
  renderBooks();
  clearInputs();
}

function clearInputs() {
  titleInput.value = '';
  authorInput.value = '';
  progressInput.value = '';
}

function toggleEdit() {
  editMode = !editMode;
  renderBooks();
}

function deleteBook(index) {
  const books = getBooks();
  books.splice(index, 1);
  localStorage.setItem('books', JSON.stringify(books));
  renderBooks();
}

function renderBooks() {
  const books = getBooks();
  bookList.innerHTML = books.length === 0
    ? '<em>Aucun livre enregistré pour le moment.</em>'
    : '';

  books.forEach((book, index) => {
    const entry = document.createElement('div');
    entry.className = 'book-entry';
    entry.innerHTML = `
      <strong>📘 Titre :</strong> ${book.title}<br>
      <strong>✍️ Auteur :</strong> ${book.author}<br>
      <strong>📈 Progression :</strong> ${book.progress}
    `;

    if (editMode) {
      const delBtn = document.createElement('button');
      delBtn.className = 'delete-btn';
      delBtn.textContent = 'Supprimer';
      delBtn.style.marginTop = '0.5rem';
      delBtn.style.padding = '0.4rem 0.8rem';
      delBtn.style.border = 'none';
      delBtn.style.borderRadius = '4px';
      delBtn.style.backgroundColor = '#d9534f';
      delBtn.style.color = '#fff';
      delBtn.style.cursor = 'pointer';
      delBtn.onclick = () => deleteBook(index);
      entry.appendChild(delBtn);
    }

    bookList.appendChild(entry);
  });
}

renderBooks();

