const myLibrary = [];

function Book(title, author, year, read) {
    this.title = title;
    this.author = author;
    this.year = year;
    this.read = read;
    this.id = crypto.randomUUID();
}

function addBookToLibrary(newEntry){
    myLibrary.push(newEntry)
}


const cardTitle = document.querySelector('.cardTitle');
const addBtn = document.getElementById('addBtn');
const modal = document.getElementById('modal');

addBtn.addEventListener('click', () =>{
    modal.showModal();
})

const modalTitle = document.getElementById('modalTitle');
const modalAuthor = document.getElementById('modalAuthor');
const modalYear = document.getElementById('modalYear');
const modalRead = document.getElementById('modalRead');

modalYear.addEventListener("input", () =>{
    modalYear.value = modalYear.value.replace(/[^0-9]/g, "");

})

const cancelBtn = document.getElementById('cancelBtn');

cancelBtn.addEventListener('click', () =>{
    modal.close();
})

const submitBtn = document.getElementById('submitBtn');

submitBtn.addEventListener('click', () =>{

    const inputTitle = modalTitle.value;
    const inputAuthor = modalAuthor.value;
    const inputYear = modalYear.value;
    let isRead = modalRead.checked;
    const newEntry = new Book(inputTitle, inputAuthor, inputYear, isRead);
    addBookToLibrary(newEntry);
    console.log(newEntry);
    console.log(myLibrary);
}) 