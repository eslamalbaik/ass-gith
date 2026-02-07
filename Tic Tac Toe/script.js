var currentPlayer = "X";

var board = ["", "", "", "", "", "", "", "", ""];

var gameOver = false;

var winningCombos = [
    [0, 1, 2],  
    [3, 4, 5], 
    [6, 7, 8],  
    [0, 3, 6],  
    [1, 4, 7],
    [2, 5, 8],  
    [0, 4, 8],  
    [2, 4, 6]   
];

var messageEl = document.getElementById("message");
var squares = document.querySelectorAll(".square");
var resetBtn = document.getElementById("reset");
var winLineEl = document.getElementById("win-line");
var winLineClasses = ["row-0", "row-1", "row-2", "col-0", "col-1", "col-2", "diag-0", "diag-1"];

for (var i = 0; i < squares.length; i++) {
    squares[i].addEventListener("click", function() {
        var index = parseInt(this.getAttribute("data-index"));

        if (board[index] === "" && !gameOver) {
            board[index] = currentPlayer;
            this.textContent = currentPlayer;
            if (currentPlayer === "O") {
                this.classList.add("player-o");
            }

            var winCombo = checkWinner();
            if (winCombo) {
                messageEl.textContent = currentPlayer + " wins!";
                gameOver = true;
                for (var w = 0; w < winCombo.squares.length; w++) {
                    squares[winCombo.squares[w]].classList.add("winning-square");
                }
                winLineEl.classList.add("show", winCombo.lineClass);
                return;
            }

            if (checkDraw()) {
                messageEl.textContent = "It's a draw!";
                gameOver = true;
                return;
            }

            if (currentPlayer === "X") {
                currentPlayer = "O";
            } else {
                currentPlayer = "X";
            }
            messageEl.textContent = currentPlayer + "'s turn";
        }
    });
}

function checkWinner() {
    for (var i = 0; i < winningCombos.length; i++) {
        var a = winningCombos[i][0];
        var b = winningCombos[i][1];
        var c = winningCombos[i][2];
        if (board[a] !== "" && board[a] === board[b] && board[b] === board[c]) {
            return { squares: [a, b, c], lineClass: winLineClasses[i] };
        }
    }
    return null;
}

function checkDraw() {
    for (var i = 0; i < board.length; i++) {
        if (board[i] === "") {
            return false;
        }
    }
    return true;
}

function resetGame() {
    currentPlayer = "X";
    gameOver = false;
    for (var i = 0; i < board.length; i++) {
        board[i] = "";
    }
    for (var i = 0; i < squares.length; i++) {
        squares[i].textContent = "";
        squares[i].classList.remove("player-o", "winning-square");
    }
    winLineEl.classList.remove("show", "row-0", "row-1", "row-2", "col-0", "col-1", "col-2", "diag-0", "diag-1");
    messageEl.textContent = "X's turn";
}

resetBtn.addEventListener("click", resetGame);
