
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
    div.dataset.opacity = 1; // Initialize opacity to 1 (fully opaque)
    div.addEventListener('mouseover', () => {
        const randomColor = '#' + Math.floor(Math.random()*16777215).toString(16);
        div.style.backgroundColor = randomColor;
        div.style.imageRendering = 'pixelated';
        div.style.filter = 'blur(0.5px) contrast(1.5)';
        
        // Decrease opacity by 10% on each hover
        div.dataset.opacity -= 0.1;
        div.style.opacity = Math.max(div.dataset.opacity, 0); // Prevent opacity from going below 0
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
            div.dataset.opacity = 1; // Initialize opacity to 1 (fully opaque)
            div.addEventListener('mouseover', () => {
                const randomColor = '#' + Math.floor(Math.random()*16777215).toString(16);
                div.style.backgroundColor = randomColor;
                div.style.imageRendering = 'pixelated';
                div.style.filter = 'blur(0.5px) contrast(1.5)';
                
                // Decrease opacity by 10% on each hover
                div.dataset.opacity -= 0.1;
                div.style.opacity = Math.max(div.dataset.opacity, 0); // Prevent opacity from going below 0
            });
        });
    }
})