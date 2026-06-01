let yourScore = 0;
let compScore = 0;

const choice = document.querySelectorAll(".btn");

const gencomputerChoice = () => {
    const choices = ["stone", "paper" , "scissor"]
    const randomIdx = Math.random() * choices.length;
    return choices[Math.floor(randomIdx)];
}
const showWinner = (userwin) => {
    if(userwin){
        ++yourScore;
        yourScore.innerText = yourScore;
        console.log("You Win");
    }
    else{
        ++compScore;
        computerScore.innerText = compScore;
        console.log("You Lose");
    }
}
const drawGame = () => {
    console.log("Game is Draw");
}
const playGame = (userChoice) => {
    console.log ("user choice is", userChoice);
    // Generate computer choice
   let compChoice = gencomputerChoice();
   console.log("computer choice is", compChoice);
   choice.forEach((btn) => {
    btn.addEventListener("click" , () => {
        console.log(btn.id);
        const userChoice = btn.id;
        playGame(userChoice);
    }); 
});

   if(userChoice === compChoice){
    drawGame();
    let userwin = true;
    if(userChoice === "stone" && compChoice === "paper"){
        userwin = false;}
    else if(userChoice === "paper" && compChoice ==="scissor"){
        userwin = false;
    }
    else if(userChoice === "scissor" && compChoice === "stone"){
        userwin = false;
    }
    else(userwin = true);
  
    showWinner(userwin);

} }

