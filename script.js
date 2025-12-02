const container = document.querySelector(".container");
const sizeValue = document.querySelector("#sizeValue");
const sizeChanger = document.querySelector("#sizeChanger");

const buttonStandard = document.querySelector("#buttonStandard");
const buttonRainbow = document.querySelector("#buttonRainbow");
const buttonErase = document.querySelector("#buttonErase");
const buttonClear = document.querySelector("#buttonClear");

let isDrawing = false;
let currentMode = "standard"; // between standard, rainbow and erase
let currentSize = 16;

function setMode(mode) {
    currentMode = mode;

    buttonStandard.classList.remove("active");
    buttonRainbow.classList.remove("active");
    buttonErase.classList.remove("active");

    if (mode === "standard") {
        buttonStandard.classList.add("active");
    }
    else if (mode === "rainbow") {
        buttonRainbow.classList.add("active");
    }
    else if (mode === "erase") {
        buttonErase.classList.add("active");
    }
}

function paintSquare(square) {
    if (currentMode === "standard") {
        square.style.backgroundColor = "black";
    }
    else if (currentMode === "rainbow") {
        square.style.backgroundColor = `rgb(${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)})`;
    }
    else if (currentMode === "erase") {
        square.style.backgroundColor = "";
    }
}

function activateDrawing(square) {
    square.addEventListener("mouseenter", () => {
        if (!isDrawing) {
            return;
        }

        paintSquare(square);
    });

    square.addEventListener("mousedown", () => {
        paintSquare(square);
    });
}

function updateGridSize(size = 16) {
    clearGrid();

    for (let index = 0; index < size * size; index++) {
        const square = document.createElement("div");
        square.classList.add("square");
        square.style.width = `calc(100% / ${size})`;
        square.style.height = `calc(100% / ${size})`;

        activateDrawing(square);

        container.appendChild(square);
    }
}

function clearGrid() {
    container.innerHTML = "";
}

buttonStandard.addEventListener("click", () => {
    setMode("standard");
});

buttonRainbow.addEventListener("click", () => {
    setMode("rainbow");
});

buttonErase.addEventListener("click", () => {
    setMode("erase");
});

buttonClear.addEventListener("click", () => {
    clearGrid();
    updateGridSize(currentSize);
});

document.addEventListener("mousedown", () => {
    isDrawing = true;
});

document.addEventListener("mouseup", () => {
    isDrawing = false;
});

container.addEventListener("mousedown", (e) => {
    e.preventDefault();
});

container.addEventListener("mouseenter", () => {
    window.getSelection().removeAllRanges();
});

sizeChanger.addEventListener("input", () => {
    currentSize = Number(sizeChanger.value);
    sizeValue.textContent = `${currentSize} x ${currentSize}`;
    updateGridSize(currentSize);
});

updateGridSize();