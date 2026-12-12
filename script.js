const myLibrary = [];

function Book() {
}

function addBookToLibrary(title, author, year){
    
    this.title = title;
    this.author = author;
    this.year = year;
}

const addBtn = document.getElementById('addBtn');
const modal = document.getElementById('modal');
const cancelBtn = document.getElementById('cancelBtn');


addBtn.addEventListener('click', () =>{
    modal.showModal();
})

cancelBtn.addEventListener('click', () =>{
    modal.close();
})
