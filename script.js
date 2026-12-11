const myLibrary = [];

function Book() {
}

function addBookToLibrary(title, author, year){
    
    this.title = title;
    this.author = author;
    this.year = year;

    

}

const addBtn = document.getElementById(addBtn);
const modal = document.getElementById(modal);

addBtn.addEventListener('click', () =>{
    modal.showModal();
})