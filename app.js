let userScore = 0;
let compScore = 0;

const score=document.querySelector(".score");
const choice = document.querySelectorAll(".btn");
const yourScore = document.getElementById("yourScore");
const computerScore = document.getElementById("compScore");
const message = document.querySelector(".message");


const genCompChoice = () => {
    const choices = ["stone", "paper" , "scissor"]
    const randomIdx = Math.random()  * choices.length;
    return choices[Math.floor(randomIdx)];
}

 const drawGame = () => {
    console.log("Game is Draw");
    message.innerText = `Game is Draw! , Computer's choice is ${genCompChoice()}`;
    message.style.color = "blue";
}
const showWinner = (userwin) => {
    if(userwin){
        console.log("You Win");
        ++userScore;
        yourScore.innerText = userScore;
        message.innerText = `You Win!, Computer's choice is ${genCompChoice()}`; 
        message.style.color = "green"; 
    }
    else{
        console.log("You Lose!");
        ++compScore;
        computerScore.innerText = compScore;
        message.innerText = `You Lose! Computer's choice is ${genCompChoice()}`; 
        message.style.color = "red";
    }}

playGame = (userChoice) => {
    console.log ("user choice is", userChoice);
    // How to Generate computer choice
   let compChoice = genCompChoice();
   console.log("computer choice is", compChoice);

if(userChoice === compChoice){
    drawGame();
}else{ let userwin = true;
if(userChoice === "stone" && compChoice === "paper"){
    userwin = false;
}
else if(userChoice === "paper" && compChoice ==="scissor"){
    userwin = false;
}
else if(userChoice === "scissor" && compChoice === "stone"){
    userwin = false;
}
else(userwin = true);

  showWinner(userwin);
}
};
choice.forEach((btn) => {
     btn.addEventListener("click" , () => {
         const userChoice = btn.id;
         playGame(userChoice);
     });
})
const resetBtn = document.querySelector(".reset-btn");
resetBtn.addEventListener("click" , () => {
    userScore = 0;
    compScore = 0;
    yourScore.innerText = userScore;
    computerScore.innerText = compScore;
    message.innerText = "Game Reset!";
})  