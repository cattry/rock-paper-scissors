function getComputerChoice(){
    let choice = Math.random();
    if (choice > 0.66){
        return "scissors";
    }
    else if (choice > 0.33){
        return "paper";
    }
    else{
        return "rock";
    }
}

function playGame(){
    let computerScore = 0;
    let humanScore = 0;

    const buttonChoices = document.querySelectorAll(".buttonChoice > button");
    const resultBox = document.querySelector(".result");

    function clickChoice(event){
        const humanSelection = event.currentTarget.textContent.toLowerCase();
        const computerSelection = getComputerChoice();

        const capHuman = humanSelection.charAt(0).toUpperCase() + humanSelection.slice(1);
        const capComp = computerSelection.charAt(0).toUpperCase() + computerSelection.slice(1);

        resultBox.textContent = `Your Choice: ${capHuman}`;
        resultBox.append(`\nComputer's Choice: ${capComp}\n`);

        playRound(humanSelection, computerSelection);
        
        if (humanScore===5){
            resultBox.append("\nYou won against the computer!");
        }
        else if (computerScore===5){
            resultBox.append("\nYou lost against the computer!");
        }

        if (humanScore===5 || computerScore===5){
            resultBox.append(`\nYour Total Score: ${humanScore}`);
            resultBox.append(`\nTotal Computer Score: ${computerScore}`);
            resultBox.append("\nThanks for playing! Refresh the page to play another round.");
            buttonChoices.forEach((button) => {
                button.removeEventListener("click", clickChoice);
            }); 
        }
    }

    buttonChoices.forEach((button) => {
        button.addEventListener("click", clickChoice);
    });

    function playRound(humanChoice, computerChoice){
        if (humanChoice===computerChoice){
            resultBox.append(`\nIt's a draw! Both of you chose ${humanChoice}.`);
        }
        else if (humanChoice==="rock" && computerChoice==="scissors" || humanChoice==="paper" && computerChoice==="rock" || humanChoice==="scissors" && computerChoice==="paper"){
            const capitalized = humanChoice.charAt(0).toUpperCase() + humanChoice.slice(1);
            resultBox.append(`\nYou win! ${capitalized} beats ${computerChoice}.`);
            humanScore++;
        }
        else{
            const capitalized = computerChoice.charAt(0).toUpperCase() + computerChoice.slice(1);
            resultBox.append(`\nYou lose! ${capitalized} beats ${humanChoice}.`);
            computerScore++;
        }
        resultBox.append(`\n\nYour Current Score: ${humanScore}`);
        resultBox.append(`\nCurrent Computer Score: ${computerScore}\n`);
    } 
}

playGame();





