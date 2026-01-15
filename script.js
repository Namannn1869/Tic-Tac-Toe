let boxes = [...document.querySelectorAll('.box')];
let resetBtn = document.querySelector('#reset');
let turnO = true; 
let newGameBtn = document.querySelector('#new-btn');
let msgContainer = document.querySelector('.msg-container');
let msg = document.querySelector('#msg');
let gameOver = false
let btn = document.querySelector('.btn');
let O_win=0
let X_win=0
let Ocounter = document.querySelector('.O-count');
let Xcounter = document.querySelector('.X-count');

const winPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8]
];

boxes.forEach((box) => {
    box.addEventListener('click', function () {

        if(gameOver){
            return
        }

        if (turnO) {
            box.innerText = 'O';
            box.style.color = '#388E3C';
            turnO = false;
            box.disabled = true;
            
        } else {
            box.innerText = 'X';
            box.style.color = 'pink';
            turnO = true;
            box.disabled = true;
            
        }

        checkWinner();
    });
});

const enableBoxes = () => {
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";
    }
};

const disableBoxes = () => {
    for (let box of boxes) {
        box.disabled = true;
    }
};

const showWinner = (winner) => {
    msg.innerText = `Congratulations, Winner is ${winner}`;
    msgContainer.classList.remove('hide');
    btn.classList.remove('hide')
    Ocounter.innerHTML=`${O_win}`
    Xcounter.innerHTML=`${X_win}`
    disableBoxes();
    gameOver =true;
};

const checkWinner = () => {
    let hasWin = false;
    for (let pattern of winPatterns) {
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;

        if (pos1Val !== "" && pos2Val!=="" && pos3Val!=="" 
            && pos1Val === pos2Val && pos2Val === pos3Val) {
            if(pos1Val=='O'){
                O_win+=1
            }
            else{
                X_win+=1
            }
            showWinner(pos1Val);
            hasWin = true;
            return;
        }
    }

    if (!hasWin) {
        const allBoxes = [...boxes].every((box) => box.innerText !== "");
        if (allBoxes) {
            btn.classList.remove('hide')
            msgContainer.classList.remove('hide');
            msg.innerText = 'Match Drawn';
            disableBoxes()
            gameOver = true
        }
    }
};

const resetGame = () => {
    turnO = true;
    gameOver = false
    enableBoxes();
    btn.classList.add('hide')
    resetBtn.innerHTML="Reset Game"
    resetBtn.style.backgroundColor ="#fafaf9"
    msgContainer.classList.add('hide');
};

const newGame = () => {
    turnO= true;
    gameOver = false
    enableBoxes()
    X_win=0
    O_win=0
    Xcounter.innerHTML="0"
    Ocounter.innerHTML="0"
    btn.classList.add('hide')
    msgContainer.classList.add('hide');

}

newGameBtn.addEventListener('click', newGame);
resetBtn.addEventListener('click', resetGame);