const gameInfo = document.querySelector('.game-info');
const boxes = document.querySelectorAll('.box');
const newGameBtn = document.querySelector('.btn');

let currentPlayer;
let gameGrid;

const winningPositions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

// Initialize the game
function initGame() {
    // Set Current Player to X 
    currentPlayer = 'X';
    gameInfo.innerText = `Current Player - ${currentPlayer}`;

    // Empty Kar Do Boxes 
    gameGrid = ["", "", "", "", "", "", "", "", ""]

    // Make Boxes Empty
    boxes.forEach((box,index) => {
        box.innerText = "";
        box.style.pointerEvents = "all";
        box.classList = `box box${index+1}`;
    });

    // Remove Active Class From Button
    newGameBtn.classList.remove("active");
}

initGame();


// Add Event Listener to all Boxes to Get Player Input
boxes.forEach((box, index) => {
    box.addEventListener('click', () => {
        handleClick(index);
    });
});

// Handle Click Game 
function handleClick(index) {
    if (gameGrid[index] === "") {
        boxes[index].style.pointerEvents = "none";
        boxes[index].innerText = currentPlayer;
        gameGrid[index] = currentPlayer;

         newGameBtn.classList.add("active");
        //swap karo turn ko
        swapTurn();
        gameInfo.textContent = `Current Player : ${currentPlayer}`;
        //check koi jeet to nahi gaya
        checkGameOver();
    }
}

// Swapping Turns 
function swapTurn() {
    if(currentPlayer ==='X'){
        currentPlayer ='O';
    }
    else{
        currentPlayer='X';
    }
    gameInfo.innerText= `Current Player - $(currentPlayer)`;
}

// Check Game is Over or Not 
function checkGameOver() {
    let winner = "";
    winningPositions.forEach((position) => {
        if ((gameGrid[position[0]] !== "" || gameGrid[position[1]] !== "" || gameGrid[position[2]] !== "") && (gameGrid[position[0]] === gameGrid[position[1]]) && (gameGrid[position[1]] === gameGrid[position[2]])) {
            boxes.forEach((box) => {
                box.style.pointerEvents = "none";
            });
            //check winner
            winner = gameGrid[position[0]] === "X" ? "X" : "O";
            //now we know X/O is winner
            boxes[position[0]].classList.add("win");
            boxes[position[1]].classList.add("win");
            boxes[position[2]].classList.add("win");
        }
    });
    
    //it means we have a winner
    if (winner !== "") {
        gameInfo.textContent = `Winner Player - ${winner}`;
        newGameBtn.classList.add("active");
        return;
    }


    // check for a tie
    let fillCount = 0;
    gameGrid.forEach((box) => {
        if (box !== "") {
            fillCount++;
        }
    });
    
    //board is filled, game is tie
    if (fillCount === 9) {
        gameInfo.innerText = "Game Tied !";
        newGameBtn.classList.add("active");
    }
}

// Add Event Listener to Button 
newGameBtn.addEventListener('click', initGame);
