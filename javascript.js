/* Get choices */

function getComputerChoice() {
	let ans = ''
	randomizer = 1 + Math.floor(Math.random()*3)
	switch (randomizer) {
		case 1:
			ans = 'rock'
			break
		case 2:
			ans = 'paper'
			break
		case 3:
			ans = 'scissors'
			break
	}
	return ans
}

function getHumanChoice() {
    return window.prompt("Enter your choice: 'rock', 'paper', or 'scissors");
}

function playRound(humanChoice, computerChoice) {
    if (humanChoice == 'rock') {
        if (computerChoice == 'paper') return [0, 1]
        if (computerChoice == 'scissors') return [1, 0]
        return [0, 0]
    }
    if (humanChoice == 'paper') {
        if (computerChoice == 'scissors') return [0, 1]
        if (computerChoice == 'rock') return [1, 0]
        return [0, 0]
    }
    if (humanChoice == 'scissors') {
        if (computerChoice == 'rock') return [0, 1]
        if (computerChoice == 'paper') return [1, 0]
        return [0, 0]
    }
}


function playGame() {
    let ans = [0, 0]
    let humanScore = 0
    let computerScore = 0 
    for (let i = 0; i < 5; i++) {
        computerChoice = getComputerChoice()
        humanChoice = getHumanChoice()
        console.log(`Round ${i+1}: human - ${humanChoice}; computer - ${computerChoice}`)
        let [h, c] = playRound(humanChoice, computerChoice)
        humanScore += h
        computerScore += c
    }
    return [humanScore, computerScore]
}

let [humanScore, computerScore] = playGame()

console.log(`Score: Human - ${humanScore},  Computer - ${computerScore}`)
let result = humanScore - computerScore
if (result > 0) {
    console.log('Human won!')
} else if (result == 0) {
    console.log('Tie!')
} else {
    console.log('Computer won!')
}