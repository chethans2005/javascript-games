document.addEventListener("DOMContentLoaded", function() {
    let userScore = 0;
    let compScore = 0;
    
    const choices = document.querySelectorAll(".choice");
    let result = document.querySelector(".result");
    let showResult = document.querySelector("#show-result"); 
    let userPoint = document.querySelector("#user-Score");
    let compPoint = document.querySelector("#comp-Score");
    let resetButt = document.querySelector(".reset");

    const genComputerChoice = () => {
        const options = ["rock" , "paper" , "scissors"];
        const randId = Math.floor(Math.random()*3);
        return options[randId];
    };

    const checkDraw = (userChoice,compChoice) =>{
        if(userChoice===compChoice) {
            return true;
        }
        return false;
    };

    const updateScore = (userScore, compScore)=> {
        compPoint.innerText = compScore;
        userPoint.innerText = userScore;
    }    

    const checkWinner = (userChoice,compChoice) => {
        if (userChoice === "rock") {
            return compChoice === "scissors";
        } else if (userChoice === "paper") {
            return compChoice === "rock";
        } else if (userChoice === "scissors") {
            return compChoice === "paper";
        }
        
    };
    const showWinner = (userChoice,compChoice,userWin) => {
        if(checkDraw(userChoice,compChoice)) {
            showResult.innerText = "It's a Draw ^_^";
        }
        else{
            checkWinner(userChoice,compChoice);
            if(userWin) {
                userScore++;
                showResult.innerText = `You Win (^_^) ${userChoice} defeats ${compChoice} !`;
            }
            else{
                compScore++;
                showResult.innerText =`You Lose (T-T) ${compChoice} defeats ${userChoice} !`;
            }
        }
        result.classList.remove("hide");
        updateScore(userScore, compScore);
    }

    const playGame = (userChoice) =>{
        console.log("You clicked =", userChoice);
        const compChoice = genComputerChoice();
        console.log("CompChoice = ", compChoice);
        const userWin = checkWinner(userChoice, compChoice);
        showWinner(userChoice, compChoice, userWin);
        resetButt.classList.remove("hideReset");
        
    };

    choices.forEach((choice) =>{
        choice.addEventListener("click",() => {
            const userChoice = choice.getAttribute("id");
            playGame(userChoice);
        } )
    });

    resetButt.addEventListener("click", ()=>{
        result.classList.add("hide");
        userScore=0;
        compScore=0;
        updateScore(userScore, compScore);
        resetButt.classList.add("hideReset");
    });

    
});