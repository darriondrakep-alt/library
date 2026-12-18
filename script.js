const myLibrary = [];

function Book(title, author, year, read){
    this.title = title;
    this.author = author;
    this.year = year;
    this.read = read;
    this.id = crypto.randomUUID();
}

function addBookToLibrary(book){
    myLibrary.push(book);
}

const addBtn = document.querySelector('#addBtn');

const cardsContainer =  document.querySelector('.cardsContainer');
const cards = document.querySelector('.cards');

//modal//
const modal = document.querySelector('#modal');
const form = document.querySelector('#bookForm');
const cancelBtn =  document.querySelector('#cancelBtn');
const submitBtn = document.querySelector('#submitBtn');
const modalTitle = document.querySelector('#modalTitle');
const modalAuthor = document.querySelector('#modalAuthor');
const modalYear = document.querySelector('#modalYear');
const modalRead = document.querySelector('#modalRead');


addBtn.addEventListener('click', ()=>{
    modal.showModal();
})

cancelBtn.addEventListener('click', () => {
    modal.close();
})

function render(){

    const fragment = document.createDocumentFragment();

    myLibrary.forEach((book) => {
        const template = document.querySelector('#cardTemplate');
        const copy = template.content.cloneNode(true);
        const readBtn = copy.querySelector('.readBtn');
        const removeBtn = copy.querySelector('.removeBtn');
        const card = document.createElement('div');
        card.className = "cards"
        card.dataset.id = book.id;
        copy.querySelector('.cardTitle').textContent = book.title;
        copy.querySelector('.cardAuthorInput').textContent = book.author;
        copy.querySelector('.cardYearInput').textContent = book.year;

        if (book.read === false){
            copy.querySelector('.readBadge').style.visibility = 'hidden';
        } else {
            copy.querySelector('.readBadge').style.visibility = 'visible';
        }

        fragment.appendChild(copy);

        readBtn.addEventListener('click', () => {

        const readBadge = document.querySelector('.readBadge');
            if (book.read === true){
                book.read = false;
                readBadge.style.visibility = 'hidden';
                render();
            } else {
                book.read = true
                readBadge.style.visibility = 'visible';
                render();
            }
        })

        removeBtn.addEventListener('click', () => {

            const index = myLibrary.findIndex((b) => b.id === card.dataset.id);
            myLibrary.splice(index, 1);
            render();
        })
    })
    cardsContainer.replaceChildren(fragment);
}

modalYear.addEventListener('input', () =>{
        modalYear.value = modalYear.value.replace(/[^0-9]/g, '')        
    })

form.addEventListener('submit', (event) =>{

    event.preventDefault();
    const title = modalTitle.value;
    const author = modalAuthor.value;
    const year = modalYear.value;
    const read = modalRead.checked;

    const newEntry = new Book(title, author, year, read)

   if (year < 999 || year > 2026){
        return console.log('Enter a valid year');
   } else if (title !== "" && author !== ""){
        addBookToLibrary(newEntry);
        render();
        modalTitle.value = "";
        modalAuthor.value = "";
        modalYear.value ="";
        modal.close();
    }
    console.log(myLibrary);
    
}) 