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

function getHumanChoice(){
    let input = prompt("Enter a choice (rock, paper or scissors):");
    return input.toLowerCase();
}

function playGame(){
    let computerScore = 0;
    let humanScore = 0;

    function playRound(humanChoice, computerChoice){
        if (humanChoice===computerChoice){
            console.log(`It's a draw! Both of you chose ${humanChoice}.`);
        }
        else if (humanChoice==="rock" && computerChoice==="scissors" || humanChoice==="paper" && computerChoice==="rock" || humanChoice==="scissors" && computerChoice==="paper"){
            const capitalized = humanChoice.charAt(0).toUpperCase() + humanChoice.slice(1);
            console.log(`You win! ${capitalized} beats ${computerChoice}.`);
            humanScore++;
        }
        else{
            const capitalized = computerChoice.charAt(0).toUpperCase() + computerChoice.slice(1);
            console.log(`You lose! ${capitalized} beats ${humanChoice}.`);
            computerScore++;
        }
    }

    for (let i=0; i<5; i++){
        const computerSelection = getComputerChoice();
        const humanSelection = getHumanChoice();

        console.log(computerSelection);
        console.log(humanSelection);

        playRound(humanSelection, computerSelection);
    }
    if (humanScore > computerScore){
        console.log("You won against the computer!");
    }
    else if (humanScore===computerScore){
        console.log("It's a draw! Both your scores are tied.");
    }
    else{
        console.log("You lost against the computer!");
    }
    console.log(`Your Total Score: ${humanScore}`);
    console.log(`Total Computer Score: ${computerScore}`);
    console.log("Thanks for playing!");
}

playGame();