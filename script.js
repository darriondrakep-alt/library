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

const sort = document.querySelector('#sort');
const readCheckbox = document.querySelector('#readCheckbox');

addBtn.addEventListener('click', ()=>{
    modal.showModal();
})

cancelBtn.addEventListener('click', () => {
    modal.close();
})

function render(){
    const list = readCheckbox.checked ? myLibrary.filter((a) => a.read) : myLibrary;
    const fragment = document.createDocumentFragment();

    list.forEach((book) => {
        const template = document.querySelector('#cardTemplate');
        const copy = template.content.cloneNode(true);
        const readBtn = copy.querySelector('.readBtn');
        const removeBtn = copy.querySelector('.removeBtn');
        const card = document.createElement('div');

        card.className = "cards";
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
            if (book.read === true){
                book.read = false;
                render();
            } else {
                book.read = true;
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

sort.addEventListener('change', () => {
            
    if (sort.value === "title"){
        myLibrary.sort((a, b) => {

            return a.title.localeCompare(b.title);
        });
    } else if (sort.value === "author"){
        myLibrary.sort((a, b) => {
            return a.author.localeCompare(b.author);
        })
    } else if (sort.value === "year"){
        myLibrary.sort((a, b) => {
            return a.year - b.year
        })
    }
        console.log(`${sort.value} selected`);
        render();
})

readCheckbox.addEventListener('change', (list) => {
    list;
    render();
})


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
        modalRead.checked = false;
        modal.close();
    }
    console.log(myLibrary);
})