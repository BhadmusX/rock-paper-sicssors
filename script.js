
         let computerScore = 0;
       let humanScore = 0;

        //computer choice
        function getcomputerchoice() {
            let random = Math.random();
            if (random < 0.3) 
                return "rock";
 else if (random < 0.7 ) 
    return "paper";
else 
    return "scissors";
}
   
    function playRound(humanchoice) {
        
        
     let computerchoice = getcomputerchoice();
        computer.textContent = "computer choose: " + computerchoice;
       human.textContent = "human choice: " + humanchoice;

      
//round results
if (computerchoice === humanchoice) {
              round.textContent = "It's a tie!";
}  else if (computerchoice === "rock" && humanchoice === "scissors") {
        computerScore++;
        round.textContent = "computer wins"
       } else if (computerchoice === "scissors" && humanchoice === "paper") {
           computerScore++;
          round.textContent = "Computer wins!";
       } else if (computerchoice === "paper" && humanchoice === "rock") {
           computerScore++;
           round.textContent= "Computer wins!";
       } else {
           humanScore++;
          round.textContent = "You win!";
        }
           //scores
           computerscores.textContent= "computer score: " + computerScore;
           humanScores.textContent = "human score: " + humanScore;
    //Playround result
       if (humanScore === 5 ){ 
         playroundresults.textContent = "human won";
       }else if (computerScore === 5 ){
        playroundresults.textContent = "computer won"
       }
       else{
        playroundresults.textContent = "";
       }
    
    }
    const buttoncontainer = document.querySelector(".buttoncontainer")
    buttoncontainer.classList.add("buttoncontainer")
    
    const divcontainer =  document.querySelector(".divcontainer");
    divcontainer.classList.add("divcontainer");

    const humanside = document.querySelector(".humanside")
    humanside.classList.add("humanside");

    const computerside = document.querySelector(".computerside")
    computerside.classList.add("computerside");


    const roundresults = document.querySelector(".roundresults");
    roundresults.classList.add("roundresults");

    const playround = document.querySelector(".playround");
    playround.classList.add("playround");

     const sides = document.querySelector(".sides");
    sides.classList.add("sides");


      const rock = document.querySelector("#rock");
      const paper = document.querySelector("#paper");
      const scissors = document.querySelector("#scissors");
      rock.addEventListener("click", () => {playRound("rock")});
      paper.addEventListener("click", () => {playRound("paper")});
      scissors.addEventListener("click", () => {playRound("scissors");});
     
      scissors.classList.add("scissors");

      paper.classList.add("paper");

      rock.classList.add("rock");
      

      //DOM method for displaying results
     const human = document.createElement("p")
     humanside.appendChild(human);

     const humanScores = document.createElement("p")
     humanside.appendChild(humanScores);


      const computer = document.createElement("p")
     computerside.appendChild(computer);

     const round = document.createElement("p")
     roundresults.appendChild(round);


      const computerscores = document.createElement("p")
     computerside.appendChild(computerscores);

      const playroundresults = document.createElement("p")
     playround.appendChild(playroundresults);

     sides.appendChild(humanside);
     sides.appendChild(computerside)