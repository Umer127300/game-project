// variable
let userScore=0;
let compScore=0;


// Element Access
const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");
const userScorePara=document.querySelector("#user-score");
const compScorePara=document.querySelector("#comp-score");

//functions
// showwinner function
const showWinner=(userWin)=>{
if(userWin===true){
   userScore++;
   userScorePara.innerText=userScore;
    msg.innerText="You win!"
    msg.style.backgroundColor="green";
 } else{
   compScore++;
   compScorePara.innerText=compScore; 
    msg.innerText="You lose!"
     msg.style.backgroundColor="red"
 }
}

//computer choice function
const genCompChoice = () => {
    let arr=["rock","paper","scissors"];
    const randIdx=Math.floor(Math.random()*3);
    return arr[randIdx];
// rock, paper. Sissors
}

// draw function
const drawGame=() =>{
console.log("game was draw");
 msg.innerText="game was draw play again";
 msg.style.backgroundColor="#081b31";
}



// Main game function
const playGame=(userChoice)=>{
    console.log("user choice",userChoice);
    //generate computer choices
    const compChoice=genCompChoice();
    console.log("compputer choice" ,compChoice)
    if(userChoice===compChoice){
        //draw
    drawGame();
 }
     else{
     let userWin=true;
     if(userChoice==="rock"){
    // scissors ,paper
    userWin=compChoice==="paper"?false:true;
  }
      else if(userChoice==="paper"){
    // scissors ,rock
     userWin=compChoice==="scissors"?false:true;
   }
 
    else{
    // scissors ,rock
     userWin=compChoice==="rock"?false:true;
  }
    showWinner(userWin);
 }

}


// click function
choices.forEach((choice) => {
    choice.addEventListener("click", () =>{
        const userChoice=choice.getAttribute("id")
          playGame(userChoice);
    });
});