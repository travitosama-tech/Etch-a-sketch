const container = document.querySelector(".container");


function createDiv() {
    return document.createElement("div");
}

function createGrid() {
    let i = 0;

    do {
        i += 1;
        container.appendChild(createDiv());
    } while (i < 16);
}