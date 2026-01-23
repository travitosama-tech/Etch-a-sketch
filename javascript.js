const container = document.querySelector(".container");


function createDiv() {
    const div = document.createElement("div");
    div.classList.add("square");
    return div;
}

function createGrid() {
    let i = 0;

    do {
        i += 1;
        container.appendChild(createDiv());
    } while (i < 16);
}

createGrid();