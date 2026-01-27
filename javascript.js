
function createGrid() {
    const container = document.querySelector(".container");
    
    // declaring current container dimensions for viewport.
    const containerWidth = window.innerWidth;
    const containerHeight = window.innerHeight;

    const divSize = 16;

    // Used math function to calculate amount of rows and columns.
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
// updates grid to match correct size when window is resized.
window.addEventListener('resize', createGrid);


let div = document.querySelectorAll('.square');

div.forEach((div) => {
    div.dataset.darkness = 1; // Initialize darkness to 1 (100% brightness)
    div.addEventListener('mouseover', () => {
        const randomColor = '#' + Math.floor(Math.random()*16777215).toString(16);
        div.style.backgroundColor = randomColor;
        div.style.imageRendering = 'pixelated';
        
        // Decrease brightness by 10% on each hover (darkening effect)
        div.dataset.darkness -= 0.1;
        const brightness = Math.max(div.dataset.darkness, 0);
        div.style.filter = `brightness(${brightness}) contrast(1.5)`;
    });
});

resizePad.addEventListener('click', function changeResolution() {
    let size = prompt("Enter a new size for the sketch pad:");

    if (size > 100) {
        alert("Size too large!");
    } else if (size && size > 0) {
        const container = document.querySelector(".container");
        
        // Remove all existing grid squares
        container.innerHTML = '';
        
        // Calculate total divs for the new grid
        const totalDivs = size * size;

        // Create new grid squares
        let i = 0;
        do {
            i++;
            const div = document.createElement("div");
            div.classList.add("square");
            container.appendChild(div);
        } while (i < totalDivs);
        
        // Re-attach hover event listeners to new squares
        let newDivs = document.querySelectorAll('.square');
        newDivs.forEach((div) => {
            div.dataset.darkness = 1; // Initialize darkness to 1 (100% brightness)
            div.addEventListener('mouseover', () => {
                const randomColor = '#' + Math.floor(Math.random()*16777215).toString(16);
                div.style.backgroundColor = randomColor;
                div.style.imageRendering = 'pixelated';
                
                // Decrease brightness by 10% on each hover (darkening effect)
                div.dataset.darkness -= 0.1;
                const brightness = Math.max(div.dataset.darkness, 0);
                div.style.filter = `brightness(${brightness}) contrast(1.5)`;
            });
        });
    }
})