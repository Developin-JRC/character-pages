let page = 1;
const statusText = document.getElementById("status");
const results = document.getElementById("results");
const pageLabel = document.getElementById("page-label");
const prevButton = document.getElementById("prev-btn");
const nextButton = document.getElementById("next-btn");

async function loadPage() {
    try { 
        const url = `https://rickandmortyapi.com/api/character?page=${page}`;

        results.textContent = ""; //clear the old cards
        statusText.textContent = "Loading...";
        
        const response = await fetch(url);

        if(!response.ok){
            statusText.textContent = `Something went wrong: (status ${response.status}). Try again.`;
            return;
        }

        const data = await response.json();
        console.log(data);
        
        const totalPages = Math.ceil(data.info.count / 20);
        console.log(totalPages); 
        pageLabel.textContent = `Page ${page} of ${totalPages}`; //label shows page 1 of 42
        prevButton.disabled = page === 1; //disable previous button if page = 1
        nextButton.disabled = page === totalPages;  //disable next button if preached the last page 
        statusText.textContent = "";
        showCards(data.results); //call showCards with the list of characters.

    } catch (error) { 
       console.log(error);
       statusText.textContent = "Can't reach the Rick and Morty Server. Check your internet and try again.";
    }
}

function nextPage() {
    page = page + 1;
    loadPage();
}

nextButton.addEventListener("click", nextPage);

function prevPage() {
    page = page - 1;
    loadPage();
}

prevButton.addEventListener("click", prevPage);

function showCards(characters) {
    characters.forEach(function (character) {
        const column = document.createElement("div");
        column.className = "col-6 col-md-4 col-lg-3";

        const card = document.createElement("div");
        card.className = "card h-100 p-2";
     
        const picture = document.createElement("img");
        picture.src = character.image;
        picture.alt = character.name;
        picture.className = "img-fluid rounded mb-2";
        card.appendChild(picture);

        const name = document.createElement("h3");
        name.className = "h6";
        name.textContent = character.name;
        card.appendChild(name);

        const info = document.createElement("p");
        info.className = "small mb-0";
        info.textContent = `${character.species} · ${character.status}`;
        card.appendChild(info);

        if(character.status === "Dead") {
            card.classList.add("dead"); //add another class to the ones already there
        }
        column.appendChild(card);
     results.appendChild(column);
    });
}

loadPage();
