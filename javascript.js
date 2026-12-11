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

console.log(getComputerChoice())

function getHumanChoice() {
    let answer = prompt('enter rock, paper,or scissors')
    return answer.toLowerCase()
}

// 

console.log(getHumanChoice())

// declare the players and computers scores 
    // create a variable for each player with a value of 0
let humanScore = 0;
let computerScore = 0;

// write logic to play a single round
    // function that takes the two prior functions as arguments
    // play out the possibilities and pick a winner to increment
    
function playRound(humanpick, computerchoice) { 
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
const humanSelection = getHumanChoice()
const computerSelection = getComputerChoice()

console.log(playRound(humanSelection,computerSelection))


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

console.log(playGame(5))


