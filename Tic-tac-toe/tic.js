document.addEventListener("DOMContentLoaded", function() {
    let boxes = document.querySelectorAll('.box');
    let reset = document.querySelector('#reset');
    let newBut = document.querySelector("#newGame");
    let mesgContainer = document.querySelector(".winMesg");
    let mesg = document.querySelector('#mesg');
    let moves = 0;
    let turnO = true;
    let instruction = document.querySelector(".instruction");
    
    const winPatterns = [
        [0,1,2],
        [0,3,6],
        [0,4,8],
        [1,4,7],
        [2,5,8],
        [2,4,6],
        [3,4,5],
        [6,7,8],    
    ];

    boxes.forEach((box) => {
        box.addEventListener("click", () => {
            instruction.style.display = "none";
            console.log("Box was clicked :)");
            moves++;
            if(turnO) {
                box.innerText = 'O';
                turnO = false;
            } else {
                box.innerText = 'X';
                turnO = true;
            }
            box.disabled = true;
            if(!checkWinner()) {
                checkDraw();
            }
        });
    });

    reset.addEventListener("click", () => {
        boxes.forEach((box) => {
            box.innerText = '';
            box.disabled = false;
        });
        turnO = true;
        moves=0;
        mesgContainer.classList.add("hide");
        instruction.style.display ="block";
        
    });

    newBut.addEventListener("click", ()=>{
        mesgContainer.classList.add("hide");
        boxes.forEach((box) => {
            box.innerText = '';
            box.disabled = false;
        });
        moves = 0;
        instruction.style.display = "block";
        console.log("New Game! ");
    })

    const disableBtn = () =>{
        for(let box of boxes){
            box.disabled = true;
        }
    }

    const showWinner = (winner) =>{
        mesg.innerText = `Congratulation, winner is ${winner} (^_^)`;
        mesgContainer.classList.remove("hide");
        disableBtn();
    };    

    const checkDraw = ()=>{
        if(moves===9){
            mesg.innerText = "It's a DRAW (T_T)";
            mesgContainer.classList.remove("hide");
        }
    }

    const checkWinner =() => {
        for(let pattern of winPatterns) {
            let pos1 = boxes[pattern[0]].innerText;
            let pos2 = boxes[pattern[1]].innerText;
            let pos3 = boxes[pattern[2]].innerText;
            if(pos1!='' && pos2!='' && pos3!='') {
                if(pos1===pos2 && pos2===pos3 ) {
                    console.log("Winner !^_^!");
                    showWinner(pos1);
                    return true;
                }
            }

        }
        return false;
    };

});
