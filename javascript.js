console.log("Hello, World!")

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
computerChoice = getComputerChoice()

humanChoice = window.prompt("Enter your choice: 'rock', 'paper', or 'scissors");

let humanScore = 0
let computerScore = 0

function updateScores(humanChoice, computerChoice) {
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

[humanScore, computerScore] = updateScores(humanChoice, computerChoice)

console.log(`Human: ${humanChoice}, Computer: ${computerChoice}, score: ${humanScore}, ${computerScore}`)