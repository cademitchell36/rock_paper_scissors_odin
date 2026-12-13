function getComputerChoice() {
    let number = Math.floor(Math.random() *3)
    if (number ===0) {
        return 'rock'
    }
    else if (number ===1) {
        return 'paper'
    }
    else if (number ===2) {
        return 'scissors'
    }
}

//console.log(getComputerChoice())

//function getHumanChoice() {
    //let answer = prompt('enter rock, paper,or scissors')
    //return answer.toLowerCase()
//}

// 

//console.log(getHumanChoice())

// declare the players and computers scores 
    // create a variable for each player with a value of 0
let humanScore = 0;
let computerScore = 0;
let winner;
// write logic to play a single round
    // function that takes the two prior functions as arguments
    // play out the possibilities and pick a winner to increment
    
function playRound(humanpick, computerchoice) { 
    
    if (humanScore > computerScore) {
        winner = 'human';
    }
    else if (computerScore> humanScore) {
        winner = 'AI';
    }

    if (humanpick ==='rock' && computerchoice === 'scissors'){
        humanScore++;
        return 'You win!, rock beats paper'
    }
    else if (humanpick === 'scissors' && computerchoice === 'rock') {
        computerScore ++;
        return 'You lose, rock beats scissors'
    }
    else if (humanpick ==='paper' && computerchoice === 'rock'){
        humanScore++;
        return 'You win, paper beats rock'
    }
    else if (humanpick ==='rock' && computerchoice === 'paper') {
        computerScore++;
        return 'You lose, paper beats rock'
    }
    else if (humanpick ==='scissors' && computerchoice === 'paper'){
        humanScore++;
        return 'You win, scissors cuts paper'
    }
    else if (humanpick === 'paper' && computerchoice=== 'scissors'){
        computerScore++
        return 'You lose, scissors cuts paper'
    }
    else if (humanpick === computerchoice) {
        return 'You tied'
    }

}
// create variable humanSelection to hold the function getHumanChoice to contain rock,paper, or scissors
// create a variable that selects all buttons and can iterate
//do an eventlistener that gets the players choce from the click
// check if anyone has 5 or more, return
//play the round
//the div will display the result of the round
 // the paragraph will display the scoreboard, 
 //if when one person reaches ===5, it will annnounce winner in scoreboard
 
const buttons = document.querySelectorAll('button');
const results = document.querySelector('.results');
const outcome = document.createElement('p');
const scoreboard = document.createElement('p');
results.appendChild(scoreboard);
results.appendChild(outcome)

buttons.forEach((button) => {
    button.addEventListener('click', function (event){
        if (humanScore >= 5 || computerScore >= 5) {
            return;
        }
        const playerchoice = event.target.textContent;
        outcome.textContent = `${playRound(playerchoice,getComputerChoice())}`;
        scoreboard.textContent = `human: ${humanScore} : ${computerScore}`;

        if (humanScore ===5 || computerScore ===5){
            scoreboard.textContent = `The winner is ${winner}`;
        }
        
        
    })
})





//console.log(playRound(humanSelection,getComputerChoice()))


function playGame(keepgoing) {
    times_played = 0
    humanScore = 0
    computerScore = 0
    while (keepgoing> times_played) {
        const humanSelection = getHumanChoice()
        const computerSelection = getComputerChoice()
        playRound(humanSelection, computerSelection);
        times_played++

    }
    return `final score: Human: ${humanScore} Computer: ${computerScore}`
}

//console.log(playGame(5))


