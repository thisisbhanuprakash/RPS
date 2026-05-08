let rock = document.getElementById('btn1');
let paper = document.getElementById('btn2');
let scissors = document.getElementById('btn3');

let box = document.getElementById('rbox');

let resultText = document.getElementById('win_result');

let computerChoiceText = document.getElementById('choice-name1');
let userChoiceText = document.getElementById('choice-name2');

let computer_score = 0;
let your_score = 0;

// choices array
const choices = ["Rock", "Paper", "Scissors"];

// main game function
function playGame(user_choice){

    // random computer choice every click
    let computer_choice = Math.floor(Math.random() * 3);

    // show choices
    userChoiceText.innerText = choices[user_choice];
    computerChoiceText.innerText = choices[computer_choice];

    // tie condition
    if(user_choice === computer_choice){

        resultText.innerText = "Match Tie 🤝";
        box.style.backgroundColor = "yellow";

    }

    // lose conditions
    else if(
        (user_choice === 0 && computer_choice === 1) ||
        (user_choice === 1 && computer_choice === 2) ||
        (user_choice === 2 && computer_choice === 0)
    ){

        resultText.innerText = "You Lose 😢";
        box.style.backgroundColor = "red";
        
        computer_score++;

    }

    // win condition
    else{

        resultText.innerText = "You Win 🎉";
        box.style.backgroundColor = "green";
        your_score++;

    }

    console.log("Your Score :", your_score);
    console.log("Computer Score :", computer_score);
}

// button events
rock.addEventListener("click", () => {
    playGame(0);
});

paper.addEventListener("click", () => {
    playGame(1);
});

scissors.addEventListener("click", () => {
    playGame(2);
});