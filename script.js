const canvasBtn = document.querySelector("#canvas");
const resetBtn = document.querySelector("#reset");
const container = document.querySelector(".container");

function loadCanvas(size) {
    let dimension = 500 / size;

    for (i = 0; i < size * size; i++) {
        let cell = document.createElement("div");
        cell.classList.add("cell");
        cell.style.setProperty("width", dimension + "px");
        cell.style.setProperty("height", dimension + "px");
        container.appendChild(cell);

        cell.addEventListener("mouseover", () => {
            cell.classList.add("active");
        })
    }
}

function clearCanvas() {
    while (container.firstChild) {
        container.removeChild(container.firstChild);
    }
}

canvasBtn.addEventListener("click", (e) => {
    let size = prompt("Please enter a canvas size");
    if (size > 100 || size < 1) {
        alert("Error: Input must be between 1 and 100")
    } else {
        clearCanvas();
        loadCanvas(Number(size));
    };
})

resetBtn.addEventListener("click", () => {
    const list = container.childNodes;
    list.forEach(element => {
        element.classList.remove("active");
    });
})

loadCanvas(16);