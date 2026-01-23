const container = document.querySelector(".container");


function createGrid() {
    const container = document.querySelector(".container");
    
    const containerWidth = window.innerWidth;
    const containerHeight = window.innerHeight;

    const divSize = 16;

    const numColumns = Math.floor(containerWidth / divSize);
    const numRows = Math.floor(containerHeight / divSize);
    const totalDivs = numColumns * numRows;
    
    let i = 0;

    do {
        i++;
        const div = document.createElement("div");
        div.classList.add("square");
        container.appendChild(div);
    } while (i < totalDivs);
}

createGrid();

window.addEventListener('resize', createGrid());