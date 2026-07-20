const board = document.getElementById("board");

function createBoard() {
    board.innerHTML = "";

    for (let i = 0; i < 81; i++) {
        const cell = document.createElement("input");

        cell.type = "text";
        cell.maxLength = 1;
        cell.inputMode = "numeric";

        cell.addEventListener("input", () => {
            if (!/^[1-9]?$/.test(cell.value)) {
                cell.value = "";
            }
        });

        board.appendChild(cell);
    }
}

createBoard();

document.getElementById("newGame").onclick = function () {
    alert("Puzzle generation will be added next.");
};

document.getElementById("check").onclick = function () {
    alert("Solution checking will be added next.");
};