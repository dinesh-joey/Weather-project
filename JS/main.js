// console.log("Hello Dinesh Welcome to JavaScript")
// console.log(typeof("JavaScript"))
// console.log(typeof(55))

// // STRINGS*********************************************************** 
// myVariable = "Mathematics";
// console.log(myVariable)

// // String Method charAt**********************************************
// console.log(myVariable.charAt(2))

// // String indexOf****************************************************
// console.log(myVariable.lastIndexOf("at"))
// console.log(myVariable.toUpperCase())

// // String Slice*****************************************************
// console.log(myVariable.slice(0,4))

// // String Lemgth Property*******************************************
// console.log(myVariable.length)

// console.log(myVariable.includes("M"))
// console.log("Dinesh loves Madhu".split(" "))

// // Numbers***********************************************************
// const myNumber = 42
// console.log(myNumber)

// Number.isNaN()
// isNaN()

// console.log(isNaN("Dinesh"))
// console.log(isNaN(25))

// // MATH PROPERTIES****************************************************

// console.log(Math.PI);
// console.log(Math.trunc(Math.PI));
// console.log(Math.round(4.5));
// console.log(Math.ceil(4.1));
// console.log(Math.floor(4.9));


// console.log(Math.pow(10,5));
// console.log(Math.min(10,2,50,0.2,120,0.1));
// console.log(Math.max(10,2,50,0.2,120,0.1));
// console.log(Math.random());
// console.log(Math.random());
// console.log(Math.random());


// console.log(Math.floor(Math.random()*100));

// const myName = "DINESH";

// console.log(myName.charAt(Math.floor(Math.random()*myName.length)));




// IF STATEMENTS*********************************************************

// let testScore = 50;
// let grade;
// let collegeStudent = false;

// if(testScore>=90) {
//     grade ='A';
// }

// else if(testScore>=80) {
//     grade = 'B';
// }
// else if(testScore>=70) {
//     grade = 'C';
// }
// else if(testScore>=60) {
//     grade = 'D';
// }
// else {
//     if(collegeStudent) {
//         grade = "Re-Enter";
//     }
//     else {
//         grade = "Fail";
// }
// }

// console.log(grade);





// SWITCH STATEMENTS************************************************

// switch (Math.floor(Math.random()*4)) {
//     case 1:
//         console.log(1);
//         break;
//     case 2:
//         console.log(2);
//         break;
//     case 3:
//         console.log(3);
//         break;
//     default:
//         console.log("Not Match!!")
// }

// let player = "Rock";
// let computer = "Papper";

// switch (player) {
//     case computer:
//         console.log("Tie..!")
//         break;
//     default:
//         console.log("NO Tie..!!")
// }


// TERNARY OPERATOR********************************************

// let subscriber = "Subscribed";
// let r= subscriber ? "Welcome Buddy" : "Kindly Subscribe..!";

// console.log(response);


// let testScore = 1;
// let grade = testScore > 89 ? "A" : testScore > 79 ? "B" : testScore > 69 ? "C" : "D";

// console.log(grade)


// let player = "Scissors";
// let computer = "Rock";
// let result = player === computer ? "Tie!!" : player === "Rock" && computer === "Papper" ? "Computer Wins.." : player === "Papper" && "computer" === "Scissors" ? "computer Wins.." : player === "Scissors" && computer === "Rock" ? "computer Wins.." : "player Wins ***";

// console.log(result);




// USER INPUT************************************************************

// let myBoolean = prompt("Enter your Name :");
// if (myBoolean) {console.log(myBoolean ?? "You didn't Enter Your Name ❌"); }
// else {
//     console.log("You didn't Enter Your Name ❌");
// }

// console.log(myBoolean.trim().length);


















// Your First Interactive Game
// let playGame = confirm("Shall we play rock, paper, scissors?");
// if (playGame) {
//     // play
//     let playerChoice = prompt("Plaese enter rock, paper, scissors");
//     if (playerChoice) {
//         let playerOne = playerChoice.trim().toLowerCase();
//         if (
//             playerOne === "rock" ||
//             playerOne === "paper" ||
//             playerOne === "scissors"
//         ) {
//             let computerChoice = Math.floor(Math.random() * 3 + 1);
//             let computer =
//               computerChoice === 1
//               ? "rock"
//               : computerChoice === 2
//               ? "paper"
//               : "scissors";

//             let result =
//               playerOne === computer
//                 ? "Tie game!"
//                 :playerOne ==="rock" && computer === "paper"
//                 ? `playerOne: ${playerOne}\nComputer: ${computer}\nComputer wins!`
//                 :playerOne === "paper" && computer === "scissors"
//                 ? `playerOne: ${playerOne}\nComputer: ${computer}\nComputer wins!`
//                 : playerOne === "scissors" && computer === "rock"
//                 ?`playerOne: ${playerOne}\nComputer: ${computer}\nComputer wins!`
//                 :`playerOne: ${playerOne}\nComputer: ${computer}\nplayerOne wins!`;
//             alert(result);
//             let playAgain = confirm("Play Again");
//             playAgain ? location.reload() : alert("Ok, thanks for playing.");
//         }   else {
//             alert("You didn't enter rock, paper, scissors.");
//         }
//     }   else{
//         alert("I guess you changed your mind. Maybe next time.");
//     }
// }   else {
//     alert("Ok, maybe next time.")
// }
























// While Loop ********************************************************

// let i = 1;
// while (i <= 100){
//     console.log(i);
//     i = i + 1;
// }

// DO WHILE LOOP********************************************************\

// let i = 50;
// do {
//     console.log(i);
//     i = i+1;
// } while(i < 50)


// for loop*************************************************************

// let name="DINESH MADHUMITHA";
// for(let i=0;i <= name.length;i++)
// {
//     console.log(name.charAt(i));
// }

// CONTINUE********************************************************

// let text = '';

// for(let i = 0; i < 10; i++) {
//     if(i === 3) {
//         continue;
//     }
//     text = text + i;
// }
// console.log(text);

// FUNCTIONS************************************************************

// email = "contactdineshjoey683@gmail.com";
// console.log("contactdineshjoey683@gmail.com".slice(0, email.indexOf("@")));


// function getUserNameFromEmai(email){
//     return(email.slice(0,email.indexOf("@")));
// }
// console.log(getUserNameFromEmai("contactdineshjoey683@gmail.com"));



// function toProperCase(name) {
//     return name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();
// }

// console.log(toProperCase("DINESH"))





// SCOPe*****************************************************************







































// ARRAY************************************************************

// const myArray = [];
// adding elements

// myArray[0] = "Dinesh";
// myArray[1] = "Madhumitha";
// myArray[2] = 2518
// myArray[3] = true

// console.log(myArray);
// console.log(myArray.length)



















// if Statements********************************************

// let testScore = 65;
// let grade;
// let collegeStudent = true;

// if (testScore >= 90) {
//     grade = "A";
// }else if (testScore >= 80) {
//     grade = "B";
// }else if (testScore >= 70) {
//     grade = "C";
// }else if (testScore >= 60) {
//     grade = "D";
// }
// else {
//     if (collegeStudent) {
//         grade = "Re-Enter";
//     }else {
//     grade = "Fail";
// }
// }

// console.log(grade);



// Switch Statements*****************************************


// let player = "rock";
// let computer = "rock";
// switch (player) {
//     case computer:
//         console.log("Tie...");
//         break;
//     case "rock":
//         if(computer === "scissors") {
//             console.log("player Wins...");
//         }
//         else {
//             console.log("computer Wins...")
//         }
//         break;
//     default:
//         console.log("No Tie !!");
// }
















// Ternary Opertors *******************************************************


// let subscriber = "Subscribed";
// let response = subscriber ? "Welcome (:" :"Kindly subscribe";
// console.log(response);




// let testScore = 50;
// let grade = testScore >= 89 ? "A" : testScore >= 79 ? "B" : testScore >= 50 ? "C" : "Fail ):";
// console.log(grade);










// example******************

// let player = "rock";
// let computer = "scissors";
// let result = 
//     player === computer 
//     ? "Tie.."
//     : player === "rock" && computer === "papper"
//     ? "💻Computer wins.."
//     : player === "papper" && computer === "scissors"
//     ? "💻Computer wins.."
//     : player === "scissors" && computer === "rock"
//     ? "💻computer wins.."
//     : "👱🏻Player wins...";
//     console.log(result);

















// User input***********************************************************



// let my = prompt("Hi Dinesh...Welcome to JavaScript ( :");
// if (my) {
//     console.log(my ?? "User didn't Enter your Name..!");
// }
// else {
//     console.log("User didn't Enter your Name...!");
// }
// console.log(my.trim().length);




// let playGame = confirm("Shall we play rock, paper, or scissors?");
// if (playGame) {
//   //play
//   let playerChoice = prompt("Please enter rock, paper, or scissors.");
//   if (playerChoice) {
//     let playerOne = playerChoice.trim().toLowerCase();
//     if (
//       playerOne === "rock" ||
//       playerOne === "paper" ||
//       playerOne === "scissors"
//     ) {
//       let computerChoice = Math.floor(Math.random() * 3 + 1);
//       let computer =
//         computerChoice === 1
//           ? "rock"
//           : computerChoice === 2
//           ? "paper"
//           : "scissors";

//       let result =
//         playerOne === computer
//           ? "Tie game!"
//           : playerOne === "rock" && computer === "paper"
//           ? `playerOne: ${playerOne}\nComputer: ${computer}\nComputer wins!`
//           : playerOne === "paper" && computer === "scissors"
//           ? `playerOne: ${playerOne}\nComputer: ${computer}\nComputer wins!`
//           : playerOne === "scissors" && computer === "rock"
//           ? `playerOne: ${playerOne}\nComputer: ${computer}\nComputer wins!`
//           : `playerOne: ${playerOne}\nComputer: ${computer}\nplayerOne wins!`;
//       alert(result);
//       let playAgain = confirm("Play Again?");
//       playAgain ? location.reload() : alert("Ok, thanks for playing ( :");
//     } else {
//       alert("You didn't enter rock, paper, or scissors.");
//     }
//   } else {
//     alert("I guess you changed your mind. Maybe next time ) :");
//   }
// } else {
//   alert("Ok, maybe next time ) :");
// }



// 



// let playGame = confirm("Shall we play rock, paper, scissors?");
// if (playGame){
//   // Play Game
//   let playerChoice = prompt("Please enter rock, paper,or scissors.");
//   if(playerChoice) {
//     let playerOne = playerChoice.trim().toLowerCase();
//     if (
//       playerOne === "rock" ||
//       playerOne === "paper" ||
//       playerOne === "scissors"
//     ) {
//       let computerChoice = Math.floor(Math.random() * 3 + 1);
//       let computer =
//         computerChoice === 1
//           ? "rock"
//           : computerChoice === 2
//           ? "paper"
//           : "scissors";
//       let result =
//         playerOne === computer
//           ? "Tie game !"
//           : playerOne === "rock" && computer === "paper"
//           ? "Computer Wins.."
//           : playerOne === "paper" && computer === "scissors"
//           ? "Computer Wins.."
//           : playerOne === "scissors" && computer === "rock"
//           ? "computer Wins.."
//           : "PlayerOne Wins......."
//       alert(result);
//       let playAgain = confirm("Play Again ?");
//       playAgain ? location.reload()
//       : alert("Ok, thanks for playing ( :");
//     } else {
//       alert("You didn't enter rock, paper, or scissors.");
//     }
//   } else {
//     alert("I guess you changed your mind, maybe next time ..!")
//   }
// } else {
//   alert("Ok, maybe next time");
// }










// LOOP*  *********************************************************


// let i = 50;
// do {
//   console.log(i);
//   i = i + 5;
// } while(i < 50)


// for loop*********************************************************************

// for(i = 0; i <=50; i++) {
//   console.log(i);
// }


// let fullName = "Dinesh";
// let age = 22;
// let isStudent = false;

// document.getElementById("p1").textContent = `Your name is ${fullName}`;
// document.getElementById("p2").textContent = `Your are ${age} years old`;
// document.getElementById("p3").textContent = `Enrolled: ${isStudent}`;

// let username = window.prompt("What's your name ?")

// let username;
// document.getElementById("mySubmit").onclick = function() {
//   username = document.getElementById("myText").value;
//   console.log(username);
// }




// increse decresse***************************************

// const decreaseBtn = document.getElementById("decreaseBtn");
// const resetBtn = document.getElementById("resetBtn");
// const increaseBtn = document.getElementById("increaseBtn");
// const countLabel = document.getElementById("countLabel");

// let count = 0;

// increaseBtn.onclick = function() {
//   count++;
//   countLabel.textContent = count;
// }

// decreaseBtn.onclick = function() {
//   count--;
//   countLabel.textContent = count;
// }
// resetBtn.onclick = function() {
//   count = 0;
//   countLabel.textContent = count;
// }




// const myCheckBox = document.getElementById("myCheckBox");
// const visaBtn = document.getElementById("visaBtn");
// const masterCardBtn = document.getElementById("masterCardBtn");
// const platinumBtn = document.getElementById("platinumBtn");
// const mySubmit = document.getElementById("mySubmit");
// const subResult = document.getElementById("subResult");
// const paymentResult = document.getElementById("paymentResult");

// mySubmit.onclick = function() {
//     if(myCheckBox.checked){
//       subResult.textContent = `You are Subscribed🖖🏻`;
//     }
//     else {
//       subResult.textContent =  `You are NOT subscribed! ) :`
//     }

//     if(visaBtn.checked){
//       paymentResult.textContent = `You are paying with visa`;
//     }
//     else if(masterCardBtn.checked){
//       paymentResult.textContent = `You are paying with MasterCard`
//     }
//     else if(platinumBtn.checked){
//       paymentResult.textContent = `You are paying with Platinum Card`
//     }
//     else{
//       paymentResult.textContent = `You must select a payment method before you proceed..!`
//     }
// }










// let day = 5;

// switch(day){
//   case 1:
//     console.log("It is Monday");
//     break;
//   case 2 :
//     console.log("It is Tuesday");
//     break;
//   case 3 :
//     console.log("It is Wednesday");
//     break;
//   case 4 :
//     console.log("It is Thursday");
//     break;
//   case 5 :
//     console.log("It is Friday");
//     break;
//   case 6 :
//     console.log("It is Saturday");
//     break;
//   case 7 :
//     console.log("It is Sunday");
//     break;
//   default:
//     console.log(`${day} is not a day`)
// }










// SLICING*************************************************************

// const email = "dinesh7@gmail.com";

// let username = email.slice(0, email.indexOf("@"));
// let extension = email.slice(email.indexOf("@") + 1);

// console.log(username);
// console.log(extension)


// const email = "dineshjoey683@gmail.com";

// let username = email.slice(0, email.indexOf("@"));
// let extension = email.slice(email.indexOf("@") + 1);

// console.log(username);
// console.log(extension);









// METHOD CHAINING*******************************************************
// *****************METHOD - 1**************************

// let username = window.prompt("Enter Your User Name :")

// username = username.trim();
// let letter = username.charAt(0);
// letter = letter.toUpperCase();

// let extraChars = username.slice(1);
// extraChars = extraChars.toLowerCase();
// username = letter + extraChars;

// console.log(username);

// ********************METHOD - 2**************************************

// username = username.trim().charAt(0).toUpperCase() + username.trim().slice(1).toLowerCase();

// console.log(username);



//  LOGICAL  OPERATORS ************************************************
//       AND == &&
//       OR  == ||
//       NOT == !

// const temp = 2;

// if(temp > 0 && temp <= 30){
//   console.log("The Weather is Good🌞");
// }
// else {
//   console.log("The Weather is Bad...🥵")
// }







//  WHILE LOOP********************************************

// let username = "";
// while(username === "" || username === null){
//   username = window.prompt(`Enter your name :`)
// }

// console.log(`Hello ${username}`);


// let loggedIn = false;
// let username;
// let password;

// while(!loggedIn){
//   username = window.prompt(`Enter your UserName :`);
//   password = window.prompt(`Enter your password :`);

//     if(username === "myUsername" && password === "myPassword"){
//       loggedIn = true;
//       console.log("You are logged in..")
//     }
//     else {
//       console.log("Invalid credentials! Please try again")
//     }
// }





// FOR LOOP **************************************************

// for(let i = 1; i <= 20; i++){

//   if(i == 5){
//     break;
//   }
//   else {
//     console.log(i);
//   }
// }







// NUMBER GUESSING GAME***********************************************

// const minNum = 1;
// const maxNum = 100;
// const answer = Math.floor(Math.random() * (maxNum - minNum + 1)) + minNum;

// let attempts = 0;
// let guess;
// let running = true;

// while(running){

//     guess = window.prompt(`Guess a number between ${minNum} - ${maxNum}`);
//     guess = Number(guess);
    
//     if(isNaN(guess)){
//         window.alert("Please enter a valid number");
//     }
//     else if(guess < minNum || guess > maxNum) {
//         window.alert("Please enter a valid number");
//     }
//     else{
//         attempts++;
//         if(guess < answer){
//             window.alert("TOO LOW! TRY AGAIN!");
//         }
//         else if(guess > answer){
//             window.alert("TOO HIGH! TRY AGAIN!");
//         }
//         else{
//             window.alert(`correct! The answer was ${answer}. It took you ${attempts}attempts`);
//             running = false;
//         }
//     }

// }






























//  Functions **************************************************************


// function happyBirthday(username, age){
//     console.log("Happy Birthday to you!");
//     console.log("Happy Birthday to you!");
//     console.log(`Happy Birthday dear ${username}!`);
//     console.log("Happy Birthday to you!");
//     console.log(`You are ${age} years old`);
// }

// happyBirthday("Dinesh", 22);




// function add(x, y){
//     let result = x + y;
//     return result;
// }

// function divide(x, y){
//     return x / y;
// }
// function multiply(x, y){
//     return x * y;
// }


// function isEven(number){

//     return number % 2 === 0 ? true : false;
// }

// function isValidEmail(email){
//     return email.includes("@") ? true : false;

//         //   ( O r )

//     // if(email.includes("@")){
//     //     return true;
//     // }
//     // else{
//     //     return false;
//     // }
// }

// console.log(isValidEmail("Dineshjoey683@gmail.com"));
// console.log(isValidEmail("Dineshjoey683.com"));
// console.log(isValidEmail("Dineshjoey683gmail.com"));






//  Variable Scope* ****************************************************

// let x = 3;

// function2();

// function function1(){
//     console.log(x);
// }

// function function2(){
//     console.log(x);
// }














//  FUNCTIONS *********************************************************


// function sum(num1, num2){
//     return num1 + num2;
// }
// console.log(sum(2, 1));




// function getNameFromEmail(email){
//     return(email.slice(0, email.indexOf("@")));
// }

// console.log(getNameFromEmail("dineshjoey683@gmail.com"));

// function getNameFromEmail(email){
//     return(email.slice(0, email.indexOf("@")));
// }
// console.log(getNameFromEmail("xxxxxxxxxxxxxyyyyyyyyyyyyy@gmila.com"));


// function getUserNameFromEmail(email){
//     return(email.slice(0, email.indexOf("@")));
// }

// console.log(getUserNameFromEmail("murali@gmail.com".toUpperCase()));
// console.log(getUserNameFromEmail("jaya@gmail.com".toUpperCase()));
// console.log(getUserNameFromEmail("pradeep@gmail.com".toUpperCase()));
// console.log(getUserNameFromEmail("amaravathi@gmail.com".toUpperCase()));
// console.log(getUserNameFromEmail("dinesh@gmail.com".toUpperCase()));
// console.log(getUserNameFromEmail("madhumitha@gmail.com".toUpperCase()));
// console.log(getUserNameFromEmail("krishna@gmail.com".toUpperCase()));
// console.log(getUserNameFromEmail("shivan@gmail.com".toUpperCase()));
// console.log(getUserNameFromEmail("munsami@gmail.com".toUpperCase()));
// console.log(getUserNameFromEmail("frontend@gmail.com".toUpperCase()));
// console.log(getUserNameFromEmail("developer@gmail.com".toUpperCase()));


// function toProperCase(name){
//     return name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();
// }

// console.log(toProperCase("diNesH"));













//  ARRAY **************************************************************

// const myArray = [];

// myArray[0] = "Dinesh";
// myArray[1] = "Joey";
// myArray[2] = 2518;
// myArray[3] = true;

// console.log(myArray);

// // console.log(myArray.length);

// // // console.log(myArray[1]);
// //            // (OR)
// // console.log(myArray[myArray.length - 4]);

// myArray.push("Front-End Developer");
// console.log(myArray);

// myArray.unshift("Web Developer");
// console.log(myArray);

// myArray.pop();
// console.log(myArray);

// myArray.shift();
// console.log(myArray);


// const myArray = [];
// myArray[0] = "India";
// myArray[1] = "Russia";
// myArray[2] = "china";
// myArray[3] = "America";

// console.log(myArray);

// myArrayA = ["Nature", "Cold", 99];
// console.log(myArrayA);

// const NewArray = [...myArray,...myArrayA]; // ...,... is concat or add in one line
// console.log(NewArray);



// const myArray = [];
// // Adding elements....

// myArray[0] = "Dinesh";
// myArray[1] = "Madhi"
// myArray[2] = 999;
// myArray[3] = true;

// console.log(myArray);

// // console.log(myArray.length);
// // console.log(myArray[0]);
// // console.log(myArray[myArray.length-1]);

// myArray.push("Love");   // **** push is used to add in last element.****
// console.log(myArray);

// // **** pop is used to delete last element.****
// myArray.pop();
// console.log(myArray);

// // **** unshift is used to add in front element. ****
// myArray.unshift("Love");
// console.log(myArray);

// // **** Shift is used to delete in front element. ****
// myArray.shift();
// console.log(myArray);


// const earnMoneyA = ["FrontEnd", "Backend", "Fullstack"];
// const earnMoneyB = ["AI", "Blockchain", "DataAnalyst"];

// const growMoneyA = ["Stocks", "Realestate", "Fixed Income"];
// const growMoneyB = ["Options", "Features"];

// const giveMoney = ["Quality Education"];


// console.log(earnMoneyA[1],earnMoneyB[2]);

// const earnMoney = [earnMoneyA,earnMoneyB];
// const growMoney = [growMoneyA,growMoneyB];

// console.log(earnMoney[0][1], giveMoney[0]);

// const Dinesh = [earnMoney, growMoney, giveMoney];
// console.log(Dinesh[0][0][1]);





// **** Rock, paper, scissors Game update using Array and while...****

// let playGame = confirm("Shall We Play Game ?");
// if(playGame) {
//     while (playGame) {
//         const playerChoice = prompt("Please enter rock, paper, or scissors");
//         if(playerChoice || playerChoice == "") {
//             const playerOne = playerChoice.trim().toLowerCase();
//             if (
//                 playerOne === "rock" ||
//                 playerOne === "paper" ||
//                 playerOne === "scissors"
//             ) {
//                 const computerChoice = Math.floor(Math.random() * 3);
//                 const rpsArray = ["rock", "paper", "scissors"];
//                 const computer = rpsArray[computerChoice];

//                 const result = 
//                 playerOne === computer
//                 ? "Tie game!"
//                 : playerOne === "rock" && computer === "paper"
//                 ? `playerOne: ${playerOne}\nComputer: ${computer}\nComputer Wins..`
//                 : playerOne === "paper" && computer === "scissors"
//                 ? `playerOne: ${playerOne}\nComputer: ${computer}\nComputer Wins..`
//                 : playerOne === "scissors" && computer === "rock"
//                 ? `playerOne: ${playerOne}\nComputer: ${computer}\nComputer Wins..`
//                 : `playerOne: ${playerOne}\nComputer: ${computer}\nplayerOne Wins..`
//                 alert(result);
//                 playGame = confirm("Play Again ?")
//                 if (!playGame) alert("Ok, thanks for playing ( :");
//                 continue;
//             } else {
//                 alert("You didn't enter rock, paper, scissors");
//                 continue;
//             }
//         } else {
//             alert("I guess you have changed your mind, Maybe next time");
//             break;
//         }
//     }
// } else {
//     alert("Ok. maybe next time.")
// }


















//  Game

// const initGame = () => {
//     const startGame = confirm("Shall we play rock, paper, scissors?");
//     startGame ? playGame() : alert("Ok, maybe next time.");
// };

// // Game flow function 
// const playGame = () => {
//   while(true) {
//     let playerChoice = getPlayerChoice();
//     playerChoice = formatPlayerChoice(playerChoice);
//     if(playerChoice === "") {
//         invalidChoice();
//         continue;
//     }
//     if(!playerChoice) {
//         decidedNotToPlay();
//         break;
//     }
//     playerChoice = evaluatePlayerChoice(playerChoice);
//     if(!playerChoice) {
//         invalidChoice();
//         continue;
//     }
//     const computerChoice = getComputerChoice();
//     const result = determineWinner(playerChoice, computerChoice);
//     displayResult(result);
//     if(askToPlayAgain()) {
//         continue;
//     } else {
//       thanksForPlaying();
//       break;
//     }
//   }
// };

// const getPlayerChoice = () => {
//     return prompt("Please enter rock, paper, scissors.");
// };


// const formatPlayerChoice = (playerChoice) => {
//     if (playerChoice || playerChoice === "") {
//         return playerChoice.trim().toLowerCase();
//     } else {
//         return false;
//     }
// };


// const decidedNotToPlay = () => {
//     alert("I guess you changed your mind. Maybe next time.");
// };


// const evaluatePlayerChoice = (playerChoice) => {
//     if (
//         playerChoice === "rock" ||
//         playerChoice === "paper" ||
//         playerChoice === "scissors"
//     ) {
//         return playerChoice;
//     } else {
//         return false;
//     }
// };


// const invalidChoice = () => {
//     alert("You didn't enter rock, paper, or scissors.");
// };



// const getComputerChoice = () => {
//     const randomNumber = Math.floor(Math.random() * 3);
//     const rpsArray = ["rock", "paper", "scissors"];
//     return rpsArray[randomNumber];
// };


// const determineWinner = (player, computer) => {
//     const winner = 
//     player === computer
//       ? "Tie Game!"
//       : player === "rock" && computer === "paper"
//       ? `playerOne: ${player}\nComputer: ${computer}\nComputer wins!`
//       : player === "paper" && computer === "scissors"
//       ? `playerOne: ${player}\nComputer: ${computer}\nComputer wins!`
//       : player === "scissors" && computer === "rock"
//       ? `playerOne: ${player}\nComputer: ${computer}\nComputer wins!`
//       : `playerOne: ${player}\nComputer: ${computer}\nplayer wins!`

//     return winner;
// };


// const displayResult = (result) => {
//     alert(result);
// };


// const askToPlayAgain = () => {
//     return confirm("Play Again?");
// };


// const thanksForPlaying = () => {
//     alert("Ok, thanks for playing.");
// };



// initGame();























//  OBJECTS   
// key-value pairs in curly braces.

// const myObj = {name: "Dinesh"};

// const anotherObj = {
//     subscriber:true,
//     age:22,
//     content: {
//         earn:"JavaScript",
//         grow:"FrontEnd Developer"
//     },
//     subdivisions:["Earn", "Grow", "Give"],
//     action: function() {
//         return`Earn by learning ${this.content.earn}`;
//     }
// };

// console.log(myObj.name);
// console.log(anotherObj.action());

// const student = {
//     name: "Dinesh",
//     age: 22,
//     course: "B.Tech IT",
//     introduce: function(){
//         return `Hi, I'm ${this.name} and I'm studying ${this.course}`
//     }
// };

// console.log(student.introduce());




// const laptop = {
//     brand: "Lenevo",
//     ram: "16GB",
//     price: 67000,
//     isSSD: true
// };
// // print Brand
// console.log(laptop.brand);

// // Update Price
// laptop.price = 59999;
// console.log(laptop.price);

// // Update RAM
// laptop.ram = "32GB";
// console.log(laptop.ram);
// console.log(laptop.isSSD);

// // Add Color
// laptop.color = "Green";
// console.log(laptop.color);





// const student = {
//     name: "Dinesh",
//     marks: 25,
//     pass: false
// };
// if(student.marks > 40){
//     student.pass = true;
//     console.log("Pass");
// } else {
//     console.log("Fail");
// }



// const car = {
//     brand: "BMW🏎️",
//     speed: 299,
//     drive: function() {
//         console.log(`The car is moving at ${this.speed}km/h`);
//     },
//     owner: function() {
//         console.log(`The car is ${this.brand}`);
//     }
// };
// car.drive();
// car.owner();













// const vechile = {
//     doors:2,
//     engine: function() {
//         return "Booooom!";
//     }
// };
// console.log(vechile.doors);

// const car = Object.create(vechile);
// console.log(car.engine());



// const mobile = {
//     brand: "Apple",
//     price: 50000,
//     is5G: true
// };
// console.log(`${mobile.brand} mobile costs 💰${mobile.price}`);



// const employe = {
//     name: "Dinesh",
//     salary: 500
// };
// employe.salary += 5000;
// console.log(employe.salary);





// const bike = {
//     brand: "Ktm",
//     speed: 279,
//     accelerate: function() {
//         this.speed += 20;
//         console.log(`The ${bike.brand} bike🏍️ updated speed is ${this.speed}🏳️`);
//     }
// };
// bike.accelerate();


// const user = {
//     name: "Dinesh",
//     address: {
//         city: "Madharpakkam",
//         pincode: 601202
//     }
// };
// console.log(user.address.city);




// const students = [
//     { name: "Dinesh", marks: 80 },
//     { name: "Bujuu", marks: 35 },
//     { name: "Madhu", marks: 60 }
// ];
// for(let i = 0; i < students.length; i++) {
//     if(students[i].marks > 50) {
//         console.log(students[i].name);
//     }
// }


// const movie = {
//     Actor: "Illaya Thalapathy Vijay⚜️",
//     Music: "GV.Prakash",
//     Director: "Lokesh",
//     Producer: "KVN Enterprises"
// };

// console.log(Object.values(movie));

// // FOR INLINE LOOP
// for( let cast in movie) {
//     // console.log(movie[cast]);
//     console.log(`${cast} it's ${movie[cast]}`);
// }


// const movie = {
//     Actor: "Illaya Thalapthy Vijay TVK",
//     Music: "Anirudh Ravichandran",
//     Director: "Atlee",
//     Producer: "AGS"
// };
// // delete movie.Director;

// console.log(Object.values(movie));
// // for inline loop;
// for(let cast in movie){
//     // console.log(movie[cast]);
//     console.log(`${cast} it's ${movie[cast]}`);
// }
// // destructuring the Object
// const {Music: myFavMusicDirector} = movie;
// console.log(myFavMusicDirector);

// const{Actor: myFavActor} = movie;
// console.log(myFavActor);





















// Classes******************************************************

// const myPizza = {
//     size: "medium",
//     crust: "original",
//     bake: function() {
//         return console.log(`Baking a ${this.size} ${this.crust} crust pizza.`);
//     }
// };

// myPizza.bake();


// class Pizza {
//     constructor() {
//         this.size = "medium";
//         this.crust = "original";
//     }
//     bake() {
//         return console.log(`Baking a ${this.size} ${this.crust} crust pizza.`);
//     }
// }

// const anotherPizza = new Pizza();
// console.log(anotherPizza.size);




// const pizza = {
//     size: "medium",
//     crust: "thin",
//     bake() {
//         console.log(`Baking a ${this.size} ${this.crust} crust pizza.`);
//     }
// };
// pizza.bake();

// // class
// class Pizza {
//     constructor() {
//         this.size = size;
//         this.crust = crust;
//     }
//     bake() {
//         console.log(`Baking a ${this.size} ${this.crust} crust pizza.`);
//     }
// }

// const Pizza = new Pizza("medium", "thin");


// Pizza.bake();









// class car {
//     constructor(brand, speed) {
//         this.brand = brand;
//         this.speed = speed;
//     }

//     drive() {
//         console.log(`${this.brand} is moving at ${this.speed} km/h`);
//     }
// }

// const car1 = new car("BMW", 120);
// const car2 = new car("Audi", 150);

// car1.drive();
// car2.drive();




// class student {
//     constructor(name, marks) {
//         this.name = name;
//         this.marks = marks;
//     }
//     checkResult() {
//         if(this.marks >= 40) {
//             console.log(`${this.name} passed`);
//         } else {
//             console.log(`${this.name} failed`);
//         }
//     }
// }

// const s1 = new student("Dinesh", 75);
// const s3 = new student("Madhumitha", 95);

// s1.checkResult();
// s3.checkResult();













// class BankAccount {
//     constructor (owner, balance){
//         this.owner = owner;
//         this.balance = balance;
//     }
//     deposit(amount) {
//         this.balance += amount;
//         console.log(`New Balance is ${this.balance}`);
//     }
//     withdraw(amount) {
//         if(amount > this.balance) {
//             console.log("Insufficient Balance");
//         } else {
//             this.balance -= amount;
//             console.log(`New Balance is ${this.balance}`);
//         }
//     }
// }

// const acc1 = new BankAccount("Dinesh", 1000);

// acc1.deposit(500);    // 1500
// acc1.withdraw(200);  // 1300
// acc1.withdraw(1300);  // Insufficient


// class Mobile {
//     constructor(brand){
//         this.brand = brand;
//         this.battery = 100  //batery starts at 100.
//     }
//     usePhone(hours) {
//         this.battery -= hours * 10;
//         // prevent battery going below 0
//         if(this.battery < 0) {
//             this.battery = 0;
//         }
//         console.log(`${this.brand} battery level: ${this.battery}%`);
//     }

//     charge() {
//         this.battery = 100;
//         console.log(`${this.brand} is fully charged. Battery: ${this.battery}%`);
//     }
// }

// // Testing

// const m1 = new Mobile("Iphone 13");


// m1.usePhone(3);   // 70
// m1.usePhone(5);   // 20
// m1.usePhone(3);   // 0 (not negative)
// m1.charge();      // 100




// const myPizza = {
//     size: "medium",
//     crust: "original",
//     bake: function() {
//         return console.log(`Baking a ${this.size} ${this.crust} crust pizza.`);
//     }
// };

// myPizza.bake();

// // Now Create a Class //
// class Pizza {
//     constructor(typePizza) {
//         this.type = typePizza;
//         this.size = "medium";
//         this.crust = "original";
//     }
//     bake() {
//         return console.log(`Baking a ${this.size} ${this.type} ${this.crust} crust pizza.`);
//     }
// }

// const anotherPizza = new Pizza("margarita Cheese🧀");
// anotherPizza.bake();







// class Mobile {
//     constructor(brandName) {
//         this.brandName = brandName;  // value from new mobile //
//         this.battery = 100;  // default value //
//     }

//     usePhone(hours) {
//         this.battery = this.battery - (hours * 10);
//         console.log(`used for ${hours} hours. Battery now: ${this.battery}%`);
//     }

//     charge() {
//         this.battery = 100;
//         console.log("Phone Charged to 100%");
//     }
// }

// // create Object //
// const myPhone = new Mobile("iphone")

// // Use for 3 hours //
// myPhone.usePhone(3);

// //  Print Battery //
// console.log("Current Battery:", myPhone.battery);

// // Charge phone //
// myPhone.charge();






// class Student {
//     constructor(studentName, studentMarks) {
//         this.name = studentName;
//         this.marks = studentMarks;
//     }

//     checkResult() {
//         if(this.marks >= 40) {
//             console.log(`${this.name} Passed🎊`);
//         } else {
//             console.log(`${this.name} Failed`);
//         }
//     }
// }

// const student1 = new Student("DINESH", 75);
// student1.checkResult();

// const student2 = new Student("MADHUMITHA", 75);
// student2.checkResult();







// class Student {
//     constructor(studentName, studentMarks) {
//         this.name = studentName;
//         this.Marks = studentMarks;
//     }

//     checkResult() {
//         if(this.Marks >= 40) {
//             console.log(`${this.name} is Passed`);
//         } else {
//             console.log(`${this.name} is Failed`);
//         }
//     }
// }

// const student1 = new Student("DINESH", 52);
// student1.checkResult();

// const student2 = new Student("MADHUMITHA", 81);
// student2.checkResult();








// class Burger {
//     constructor(burgerType) {
//         this.type = burgerType; // Value Form New Burger //
//         this.size = "regular";  // Default Size //
//         this.cheese = true;     // Default Value //
//     }

//     prepare() {
//         if(this.cheese) {
//             console.log(`Preparing a ${this.size} ${this.type} burger with cheese`);
//         } else {
//             console.log(`Preparing a ${this.size} ${this.type} burger without cheese`);
//         }
//     }
// }

// const burger1 = new Burger("Chicken");
// burger1.prepare();

// const burger2 = new Burger("veg");
// burger2.cheese = false;  // Changing property after object creation. //
// burger2.prepare();













// const myPizza = {
//     size: "medium",
//     crust: "original",
//     bake: function() {
//         return console.log(`Baking a ${this.size} ${this.crust} crust pizza`);
//     }
// };
// // myPizza.bake();


// class Pizza {
//     constructor(pizzaType, pizzaSize, pizzaCrust) {
//         this.type = pizzaType; // value from new burger //
//         this.size = pizzaSize;
//         this.crust = pizzaCrust;
//         this.toppings = "Olives";
//     }
//     bake() {
//         return console.log(`Baking a ${this.size} ${this.crust} crust pizza with ${this.toppings}`);
//     }
// }

// const pizza1 = new Pizza("margarita", "small", "peporini");
// pizza1.bake();

// // const pizza2 = new Pizza("cheese", "large", "chicken");
// // pizza2.bake();

// myPizza.toppings = "Sausage";
// myPizza.bake();







// If balance is sufficient → subtract amount

// If not → print "Insufficient balance"

// Balance should NEVER go negative


// class BankAccount {
//     constructor(accountHolder) {
//         this.accountHolder = accountHolder;
//         this.balance = 0;
//     }

//     deposit(amount) {
//         this.balance += amount;
//         console.log(`Deposited ₹${amount}. Current balace: ₹${this.balance}`);
//     }

//     withdraw(amount) {
//         if(amount <= this.balance) {
//             this.balance -= amount;
//             console.log(`Withdrawn ₹${amount}. Current balance: ₹${this.balance}`);
//         } else {
//             console.log("Insufficient Balance.")
//         }
//     }

//     checkBalance() {
//         console.log(`Current Balance : ₹${this.balance}`);
//     }
// }

// // Testing //
// const acc1 = new BankAccount("Dinesh");

// acc1.deposit(5000);
// acc1.withdraw(0.50);
// acc1.withdraw(4000);
// acc1.checkBalance();





// Create a class //

// class Pizza {
//     constructor(typePizza, sizePizza, crustPizza) {
//         this.type = typePizza;
//         this.size = sizePizza;
//         this.crust = crustPizza;
//         this.toppings = [];
//     }

//     getToppings() {
//         return this.toppings;
//     }

//     setToppings(toppingsPizza) {
//         this.toppings.push(toppingsPizza);
//     }

//     bake() {
//         return console.log(`Baking a ${this.size} ${this.type} ${this.crust} crust pizza with ${this.toppings}`);
//     }
// }

// // object //
// const myPizza = new Pizza("margarita", "small", "thin");
// // update Toppings //
// // myPizza.toppings = "sausage";      (or)
// myPizza.setToppings("Sausagerrr");
// myPizza.setToppings("Egg");
// myPizza.setToppings("Cheese");
// myPizza.setToppings("Chicken");

// console.log(myPizza.getToppings());

// myPizza.bake();





// class Pizza {
//     constructor(sizePizza) {
//         this.size = sizePizza;
//         this.crust = "original";
//     }
//     getToppings() {
//         return this.toppings;
//     }
//     setToppings(toppingsPizza) {
//         this.toppings.push(toppingsPizza);
//     }
// }


// class Product {
//     constructor(name, price) {
//         this.name = name;
//         this.price = price;
//     }

//     displayProduct(){
//         console.log(`Product: ${this.name}`);
//         console.log(`Price: $${this.price.toFixed(2)}`);
//     }

//     calculateTotal(salesTax) {
//         return this.price + (this.price * salesTax)
//     }
// }

// const salesTax = 0.05;

// const product1 = new Product("Shirt", 19.99);
// const product2 = new Product("Phant", 100.00);

// product1.displayProduct();
// // product2.displayProduct();

// const total = product1.calculateTotal(salesTax);
// // const total = product2.calculateTotal(salesTax);
// console.log(`Total price (with tax): $${total.toFixed(2)}`);

















//  Temperature Conversition Project mini ******************************** //


// const textbox = document.getElementById("textbox");
// const toFahrenheit = document.getElementById("toFahrenheit");
// const toCelcious = document.getElementById("toCelcious");
// const result = document.getElementById("result");
// let temp;



// function convert(){
//     if(toFahrenheit.checked) {
//         temp = Number(textbox.value);
//         temp = temp * 9 / 5 + 32;
//         result.textContent = temp.toFixed(1) + "°F"
//     }
//     else if(toCelcious.checked) {
//         temp = Number(textbox.value);
//         temp = (temp - 32) * (5/9);
//         result.textContent = temp.toFixed(1) + "°C"
//     }
//     else {
//         result.textContent = "Select a unit";
//     }
// }



















//  JSON (JavaScript Object Notation ) //*********************************
//  text format
//  to send & receive data in many programing languages 




// const myObj = {
//     name: "Dinesh",
//     content: ["Earn", "Grow", "Give"],
//     sub: function(){
//         console.log("Thanks for clicking bell icon");
//     }
// };
// // console.log(myObj);
// // console.log(myObj.name);
// // myObj.sub();

// const sendJSON = JSON.stringify(myObj);
// console.log(sendJSON);



//  ChatGpt Examples......//

// let person = {
//   name: "Dinesh",
//   age: 22,
//   city: "Chennai"
// };

// const convertJson = JSON.stringify(person);
// console.log(convertJson);




// let data = '{"brand":"BMW","price":5000000}';

// let carObj = JSON.parse(data);

// console.log(carObj.price);
// console.log(typeof carObj);




// let fruits = {
//   items: ["apple", "banana", "mango"]
// };
// const convertJson = JSON.stringify(fruits);
// console.log(convertJson);


// let jsonData = `{
//   "students": [
//     {"name": "Arun", "marks": 80},
//     {"name": "Karthik", "marks": 75}
//   ]
// }`;

// let myObj = JSON.parse(jsonData);

// console.log(myObj.students[0].name);




// let obj = { name: "Dinesh" };

// let json = JSON.stringify(obj);

// console.log(typeof json);


// let obj = {
//   name: "Dinesh",
//   greet: function() {
//     console.log("Hello");
//   }
// };

// let json = JSON.stringify(obj);
// console.log(json);













// Errors and Error Handling //


// "use strict";

// const makeError = function() {
//     try {
//         const name = "Dinesh";
//         name = "Like";
//     } catch(err) {
//         console.err(err.stack);
//     }
// };
// makeError();



// try {
//   console.log(age);   // age not defined
// } catch (error) {
//   console.log("Error happenedddd!");
// }


// try {
//     console.log(age);
// } catch(error) {
//     console.log(error.message);
// }



















// const display = document.getElementById("display");


// function appendToDisplay(input) {
//     display.value += input;
// };


// function calculate(input) {
//     try {
//         if (display.value === "") return;
//         display.value = eval(display.value);
//     }
//     catch(error) {
//         display.value = "Error";
//     }
// };


// function clearDisplay(input) {
//     display.value = "";
// };

































// document.title = "Dinesh Madhu";
// document.body.style.backgroundColor = "hsl(0, 20%, 15%)";

// console.dir(document);




// const username = "dinesh";
// const welcomeMsg = document.getElementById("welcome-msg");

// welcomeMsg.textContent += username === "" ? `guest` : username;




// elements selectors = Methods used to target and manipulate HTML elements--------------------------------------------------------------------------------------------
//                      they allow you to select one or multiple HTML elements
//                      from the DOM (Document object Model)

// 1. document.getElementById()        // ELEMENT OR NULL
// 2. document.getElementByClassName()        // HTML COLLECTION
// 3. document.getElementByTagName()        // HTML COLLECTION
// 4. document.querySelector()        // ELEMENT OR NULL
// 5. document.querySelectorAll()        // NODELIST

















// ---------------------------------DOM navigation = The process of navigating through the structure------------------------------------------------------------------- 
//                                                   of an HTML document using JavaScript.

//                                                   .firstElementChild
//                                                   .lastElementChild
//                                                   .nextElementbySibling
//                                                   .previousElementbySibling
//                                                   .parentElement
//                                                   .childen


// -------------- .firstElementChild -----------------------------------------
// const element = document.getElementById("desserts");
// const firstChild = element.firstElementChild;
// firstChild.style.backgroundColor = "yellow";




//  ------------ .querySelectorAll -------------------------

// const ulElements = document.querySelectorAll("ul");

// ulElements.forEach(ulElements => {
//     const lastChild = ulElements.lastElementChild;
//     lastChild.style.backgroundColor = "yellow";
// });





// ---------------- .nextElementbySibling ------------------
// const element = document.getElementById("orange");
// const nextsibiling = element.nextElementSibling;
// nextsibiling.style.backgroundColor = "purple";







//  ------------- .previousElementbySibling -----------------

// const element = document.getElementById("onions");
// const prevSibiling = element.previousElementSibling;
// prevSibiling.style.backgroundColor = "steelblue";








// ---------------- .parentElement -------------------------

// const element = document.getElementById("apple");
// const parent = element.parentElement;
// parent.style.backgroundColor = "red";






// ---------------- .children -------------------------


// const element = document.getElementById("fruits");
// const childrens = element.children;


// Array.from(childrens).forEach(child => {
//     child.style.backgroundColor = "gold"  
// });














// ------------------------------------------------------------- Add HTML tag elements --------------------------------------------------------------------------------

// Step 1 create the Element //
// const newH1 = document.createElement("h1");

// step 2 Add Attributes/Properties //
// newH1.textContent = "I like pizza !🤤";
// newH1.id = "myH1";
// newH1.style.color = "red";
// newH1.style.textAlign = "center";

// step 3 Append Element To DOM   [ .append() is Last Child   &   .prepend() is First Child   ] //

// document.body.append(newH1);
// document.body.prepend(newH1);
// document.getElementById("box2").append(newH1);

// const box2 = document.getElementById("box2");
// document.body.insertBefore(newH1, box2);
// const box3 = document.getElementById("box3");
// document.body.insertBefore(newH1, box3);




// Step 4 Remove HTML Element //

// document.body.removeChild(newH1);
// document.body.removeChild(box4);





// let list = document.getElementById("list");

// let newItem = document.createElement("li");

// newItem.innerText = "Item 2";

// list.prepend(newItem);

// let list = document.getElementById("list");
// list.removeChild(list.lastElementChild);



// const btn = document.getElementById("colorBtn");

// btn.addEventListener('click', function() {
//     // document.body.style.backgroundColor = "yellow";
//     if(document.body.style.backgroundColor === "yellow") {
//         document.body.style.backgroundColor = "white";
//     } else {
//         document.body.style.backgroundColor = "yellow"
//     }
// });


















//  ------------------------------------------------------------------ Event Listener ---------------------------------------------------------------------------------
//                                         EventListener = Listen for specific events to create interactive web pages
//                                                         events: click, mouseover, mouseout
//                                                         .addEventListener(event, callBack);


// const myBox = document.getElementById("myBox");
// const myButton = document.getElementById("btn");

// myButton.addEventListener("click", event => {
//     event.target.style.backgroundColor = "tomato";
//     event.target.textContent = "Ouch🤧";
// });
// function changeColor(event){
//     event.target.style.backgroundColor = "tomato";
//     event.target.textContent = "Ouch🤧";
// }

// myBox.addEventListener("click", changeColor);
 

// ------------Events------------

// const myBox = document.getElementById("myBox");
// myButton.addEventListener("click", function(event) {
//     myBox.style.backgroundColor = "steelblue";
//     myBox.textContent = "Love You";
// });



// -----------mouseover-------------------

// myButton.addEventListener("mouseover", event => {
//     myBox.style.backgroundColor = "gold";
//     myBox.textContent = "Think before You Click !";
// });


// ------------mouseout------------------------

// myButton.addEventListener("mouseout", event => {
//     myBox.style.backgroundColor = "lightgrey";
//     myBox.textContent = "Try Again😉";
// });




// chatgpt test question //



// const button = document.getElementById("colorBtn");

// const colors = ["yellow", "blue", "green"];

// let currentIndex = 0;

// button.addEventListener("click", function() {
//     document.body.style.backgroundColor = colors[currentIndex];
//     currentIndex++;
//     if(currentIndex >= colors.length) {
//         currentIndex = 0;
//     }
// });










// EventListener = Listen for specific events to create interactive webpages
//                 events: keydown, keyup
//                 document.addListener(event, callback);


// const myBox = document.getElementById("myBox");

// document.addEventListener("keydown", event => {
//     // console.log(`key down = ${event.key}`);
//     myBox.textContent = "😎";
//     myBox.style.backgroundColor = "yellow";
// });

// document.addEventListener("keyup", event => {
//     // console.log(`key up = ${event.key}`);
//     myBox.textContent = "😉";
//     myBox.style.backgroundColor = "steelblue";
// });


// const myBox = document.getElementById("myBox");

// const moveAmount = 10;
// let x = 0;
// let y = 0;

// document.addEventListener("keydown", event => {
//     myBox.textContent = "😫";
//     myBox.style.backgroundColor = "tomato";
// });

// document.addEventListener("keyup", event => {
//     myBox.textContent = "🤩";
//     myBox.style.backgroundColor = "steelblue";
// });

// document.addEventListener("keydown", event => {

//     if(event.key.startsWith("Arrow")){

//         switch(event.key){
//             case "ArrowUp":
//                 y -= moveAmount;
//                 break;
//             case "ArrowDown":
//                 y += moveAmount;
//                 break;
//             case "ArrowLeft":
//                 x -= moveAmount;
//                 break;
//             case "ArrowRight":
//                 x += moveAmount;
//                 break;
//         }

//         myBox.style.top = `${y}px`;
//         myBox.style.left = `${x}px`;
//     }
// });





// const myBox = document.getElementById("myBox");

// const moveAmount = 10;
// let x = 0;
// let y = 0;

// document.addEventListener("keydown", event => {

//     if(event.key.startsWith("Arrow")){

//         switch(event.key){
//             case "ArrowUp":
//                 y -= moveAmount;
//                 break;

//             case "ArrowDown":
//                 y += moveAmount;
//                 break;

//             case "ArrowLeft":
//                 x -= moveAmount;
//                 break;

//             case "ArrowRight":
//                 x += moveAmount;
//                 break;
//         }

//         myBox.style.top = `${y}px`;
//         myBox.style.left = `${x}px`;
//     }
// });
















// --------------------------------------------------------------------------------------------------------------------------------------------
// NodeList = static collection of HTML elements by (id, class, element)
//            can be created by using querySelectorAll()
//            similar to an Array, but no (map, filter, reduce)
//            NodeList won't update to automatically reflect changes

// let buttons = document.querySelectorAll(".myButtons");

// ADD HTML/CSS PROPERTIES //

// buttons.forEach(button => {
//     button.style.backgroundColor = "green";
//     button.textContent += "😉"
// });

// CLICK event listener //

// buttons.forEach(button => {
//     button.addEventListener("click", event => {
//         event.target.style.backgroundColor = "steelblue";
//         button.textContent = "Thank You🙏🏻";
//     })
// });

// MOUSEOVER + MOUSEOUT event listerner //

// buttons.forEach(button => {
//     button.addEventListener("mouseover", event => {
//         button.textContent = "Are You Sure!";
//         event.target.style.backgroundColor = "red";
//     })
// })

// MOUSEOUT //

// buttons.forEach(button => {
//     button.addEventListener("mouseout", event => {
//         button.textContent = "Try Again..";
//         event.target.style.backgroundColor = "green";
//     })
// })


// ADD AN ELEMET //

// const newButton = document.createElement("button"); // step 1
// newButton.textContent = "Button 5"; // step 2
// newButton.classList = "myButtons";
// document.body.appendChild(newButton);























// -----------------------------------------------------------------------------------------------------------------------------------------------
// classList = Element property in JavaScript used to interact
//             with an element's list of classes (css classes)
//             Allows you to make reusable classes for many elements
//             across your webpage.

// add()
// remove()
// toggle(Remove if present, Add if not)
// replace(oldClass, newClass)
// contains()


// const myButton = document.getElementById("myButton");

// ADD //
// myButton.classList.add("enabled");
// myButton.classList.add("hover");

// Remove //
// myButton.classList.remove("enabled");


// myButton.addEventListener("mouseover", event => {
//     event.target.classList.add("hover");
//     event.target.style.backgroundColor = "red";
// });

// myButton.addEventListener("mouseout", event => {
//     event.target.classList.add("enabled");
//     event.target.style.backgroundColor = "green";
// });


// myButton.addEventListener("click", event => {
//     event.target.classList.replace("enabled", "disabled");
// });




















// ------------------------------------------------------------------ Rock, Paper, Scissors Game -------------------------------------------------------------------

// const choices = ["rock", "paper", "scissors"];
// const playerDisplay = document.getElementById("playerDisplay");
// const computerDisplay = document.getElementById("computerDisplay");
// const resultDisplay = document.getElementById("resultDisplay");
// const playerScoreDisplay = document.getElementById("playerScoreDisplay");
// const computerScoreDisplay = document.getElementById("computerScoreDisplay");
// let playerScore = 0;
// let computerScore = 0;


// function playGame(playerChoice) {

//     const computerChoice = choices[Math.floor(Math.random() * 3)];
//     let result = "";

//     if(playerChoice === computerChoice){
//         result = "It's a Tie!😉";
//     }
//     else{
//         switch(playerChoice){
//             case "rock":
//                 result = (computerChoice === "scissors") ? "You Win🎉" : "You Lose😥";
//                 break;
//             case "paper":
//                 result = (computerChoice === "rock") ? "You Win🎉" : "You Lose😥";
//                 break;
//             case "scissors":
//                 result = (computerChoice === "paper") ? "You Win🎉" : "You Lose😥";
//                 break;
//         }
//     }
    
//     playerDisplay.textContent = `PLAYER: ${playerChoice}`;
//     computerDisplay.textContent = `COMPUTER: ${computerChoice}`;
//     resultDisplay.textContent = result;

//     resultDisplay.classList.remove("greenText", "redText", "greyText");

//     switch(result) {
//         case "You Win🎉":
//             resultDisplay.classList.add("greenText");
//             playerScore++;
//             playerScoreDisplay.textContent = playerScore;
//             break;

//         case "You Lose😥":
//             resultDisplay.classList.add("redText");
//             computerScore++;
//             computerScoreDisplay.textContent = computerScore;
//             break; 

//         case "It's a Tie!😉":
//             resultDisplay.classList.add("greyText");
//             break;    
//     }
// }











// -----------------------------------------------------------------------------------------------------------------------------------------

// Promises = An Object that manages asynchronous operations.
//            Wrap a Promise object arround {asynchronous code}
//            "I promise to return a value"
//            PENDING -> RESOLVED or REJECTED
//            new Promise ((resolve, reject) => {asynchronous code})

// DO THESE CHORES IN ORDER 

// 1. WALK THE DOG //
// 2. CLEAN THE KITCHEN //
// 3. TAKE OUT THE TRASH //

// function walkDog(callback) {

//     setTimeout(() => {
//         console.log("You walk the dog 🐕 ");
//         callback();
//     }, 1500)
// }

// function cleanKitchen(callback) {

//     setTimeout(() => {
//         console.log("You clean the kitchen 🧼 ");
//         callback();
//     }, 1800)
// }

// function takeTrash(callback) {

//     setTimeout(() => {
//         console.log("You take out the Trash out 🚮");
//         callback();
//     }, 2000)
// }

// walkDog(() => {
//     cleanKitchen(() => {
//         takeTrash(() => console.log("You finished all the chores✅"));
//     });
// });























// ------------------------------------------------------------------------------------------------------------------------------------

// Fetch API = Function used for making HTTP requests to fetch resources.
//             (JSON style data, images, files)
//             Simplifies asynchronous data fetching in JavaScript and
//             used for interacting with APIs to retrive and send data 
//             asynchronously over the web.
//             fetch(url, {options})

// async function fetchData() {

//     try{

//         const pokemonName = document
//         .getElementById("pokemonName")
//         .value
//         .toLowerCase();

//         const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);

//         if(!response.ok){
//             throw new Error("Could not fetch resource");
//         }

//         const data = await response.json();
//         const pokemonSprite = data.sprites.front_default;
//         const imgElement = document.getElementById("pokemonSprite");

//         imgElement.src = pokemonSprite;
//         imgElement.style.display = "block";
//     }
//     catch(error){
//        console.error(error);
//     }
// }

// async function fetchData() {

//     try{

//         const pokemonName = document.getElementById("pokemonName").value.toLowerCase();
//         const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);

//         if(!response.ok){
//             throw new Error("Could not fetch resource")
//         }

//         const data = await response.json();
//         console.log(data);
//     }
//     catch(error){
//        console.error(error);
//     }
// }





















// --------------------------------------------------------------------------------------------------------------------------------


// Callback Hell = situation in JavaScript whwere callbacks 
//                 are nested within other callbacks to the 
//                 degree where the code is difficult to read.
//                 old pattern to handle asynchronous functions.
//                 use promises + async/await to avoid callback hell.


// function task1(callback){

//     setTimeout(() =>{
//         console.log("Task 1 completed");
//         callback();
//     }, 8000);
    
// }

// function task2(callback){

//     setTimeout(() =>{
//         console.log("Task 2 complete");
//         callback();
//     }, 100);
    
// }

// function task3(callback){

//     setTimeout(() => {
//         console.log("Task 3 completed");
//         callback();
//     },100);
    
// }

// function task4(callback){
//     setTimeout(() => {
//         console.log("Task 4 complete");
//         callback();
//     }, 100);
    
// }

// task1(() => {
//     task2(() => {
//         task3(() => {
//             task4(() => {
//                 console.log("All Tasks Completed.")
//             });
//         });
//     });
// });














// function task1(callback){
//     setTimeout(() => {
//         console.log("Washing clothes...");
//         callback();
//     }, 100);
// }

// function task2(callback){
//     setTimeout(() => {
//         console.log("Drying clothes...");
//         callback();
//     },100);
// }

// function task3(callback){
//     setTimeout(() => {
//         console.log("Folding clothes...");
//         callback();
//     },100);
// }


// task1(() => {
//     task2(() => {
//         task3(()=>{
//             console.log("All clothes work done! ")
//         });
//     });
// });





// function orderFood(callback){
//     setTimeout(() => {
//         console.log("Ordering food...");
//         callback();
//     },2000);
// }

// function cookFood(callback){
//     setTimeout(() => {
//         console.log("Cooking food...");
//         callback();
//     },3000);
// }

// function serveFood(callback){
//     setTimeout(() => {
//         console.log("Serving food...");
//         callback();
//     },1000);
// }

// function eatFood(callback){
//     setTimeout(() => {
//         console.log("Eating food...");
//         callback();
//     },2000);
// }

// orderFood(() => {
//     cookFood(() => {
//         serveFood(() => {
//             eatFood(() => {
//                 console.log("Dinner completed!")
//             });
//         });
//     });
// });







// function connectDatabase(callback){
//     setTimeout(() => {
//         console.log("Connecting to database...");
//         callback();
//     },2000);
// }

// function findUser(callback){
//     setTimeout(() => {
//         console.log("User found👤");
//         callback();
//     },1000);
// }

// function checkPassword(callback){
//     setTimeout(() => {

//         const passwordCorrect = true;

//         if(passwordCorrect){
//             console.log("Password verified✅");
//             callback();
//         }
//         else{
//             console.log("Password incorrect❌");
//             console.log("Login failed❌")
//         }
//         // console.log("Password verified✅"); //
//         // callback(); //
//     },1500);
// }

// function generateToken(callback){
//     setTimeout(() => {
//         console.log("Token generated✅");
//         callback();
//     },1000);
// }

// connectDatabase(() => {
//     findUser(() => {
//         checkPassword(() => {
//             generateToken(() => {
//                 console.log("Login successful")
//             });
//         });
//     });
// });















































// -----------------------------------------------------------------------------------------------------------------------------------------

// Promises = An Object that manages asynchronous operations.
//            Wrap a Promise object arround {asynchronous code}
//            "I promise to return a value"
//            PENDING -> RESOLVED or REJECTED
//            new Promise ((resolve, reject) => {asynchronous code})


// do this //

// 1. Walk the Dog.
// 2. Clean the kitchen.
// 3. Take out the trash.


// function walkDog(){

//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//         resolve("You walk the dog🐕");
//     },1500);
//     });
// }

// function cleanKitchen(){


//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//         resolve("You clean the kitchen...");
//     },2000);
//     });
// }

// function takeTrash(){

//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//         resolve("You take trash");
//     },500);
//     });
// }




// walkDog()
// .then(value => {
//     console.log(value); 
//     return cleanKitchen();
// })
// .then(value => {
//     console.log(value); 
//     return takeTrash();
// })
// .then(value => {
//     console.log(value); 
//     console.log("You completed all Tasks.");
// });





// walkDog()
// .then(value => {
//     console.log(value);
//     return cleanKitchen();
// })
// .then(value => {
//     console.log(value);
//     return takeTrash();
// })
// .then(value => {
//     console.log(value);
//     console.log("You completed all Tasks.");
// })
// .catch(error => console.log(error));












// function startBike(){
//     return new Promise((resolve, reject) =>{
//         setTimeout(() => {
//             resolve("Starting bike...")
//         },1000);
//     });
// }

// function rideBike(){
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve("Riding bike...")
//         },3000);
//     });
// }

// function reachOffice() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve("Reached office...")
//         },1000);
//     });
// }

// function parkBike(resolve, reject) {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve("Bike parked...");
//         },500);
//     });
// }



// // startBike()
// // .then(value => {
// //     console.log(value);
// //     return rideBike();
// // })
// // .then(value => {
// //     console.log(value);
// //     return reachOffice();
// // })
// // .then(value => {
// //     console.log(value);
// //     return parkBike();
// // })
// // .then(value => {
// //     console.log(value);
// //     console.log("Workday started!");
// // })


// startBike()
// .then(value => {
//     console.log(value);
//     return rideBike();
// })
// .then(value => {
//     console.log(value);
//     return reachOffice();
// })
// .then(value => {
//     console.log(value);
//     return parkBike();
// })
// .then(value => {
//     console.log(value);
//     console.log("Workday started!");
// })






// function connectServer() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve("Connecting to server...");
//         },1000);
//     });
// }

// function downloadFile() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve("Downloading file...");
//         },4000);
//     });
// }

// function saveFile() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve("File saved successfully")
//         },1500);
//     });
// }

// function closeConnection() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve("Connection closed");
//         },500);
//     });
// }




// connectServer()
// .then(value => {
//     console.log(value);
//     return downloadFile();
// })

// .then(value => {
//     console.log(value);
//     return saveFile();
// })

// .then(value => {
//     console.log(value);
//     return closeConnection();
// })

// .then(value => {
//     console.log(value)
//     console.log("Download Complete");
// })













// -----------------------------------------------------------------------------------------------------------------------------------------------------

// Async/Await = Async -> makes a function that returns a Promise
//               Await -> makes an async function used to wait for a Promise to resolve

//               Allows you to write asynchronous code in a more synchronous and readable way.
//               Async doesn't have resolve or reject parameters
//               Everything after Await is placed in an event queue.








// function walkDog(){

//     return new Promise((resolve, reject) => {
//         setTimeout(() => {

//             const dogWalked = true;

//             if(dogWalked){
//                 resolve("You walk the dog🐕");
//             }
//             else {
//                 reject("You didn't walk the dog🦮");
//             }
//         },1500);
//     });
// }

// function cleanKitchen(){


//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//         resolve("You clean the kitchen...");
//     },2000);
//     });
// }

// function takeTrash(){

//     return new Promise((resolve, reject) => {
//         setTimeout(() => {

//             const takeTrash = false;

//             if(takeTrash) {
//                 resolve("You take trash");
//             }
//             else {
//                 reject("You didn't take trash ♻️")
//             }
//         },500);
//     });
// }





// walkDog()
// .then(value => {
//     console.log(value); 
//     return cleanKitchen();
// })
// .then(value => {
//     console.log(value); 
//     return takeTrash();
// })
// .then(value => {
//     console.log(value); 
//     console.log("You completed all Tasks.");
// })
// .catch(error => console.error(error));



// async function doChores() {
//     try {
//         const dog = await walkDog();
//         console.log(dog);

//         const kitchen = await cleanKitchen();
//         console.log(kitchen);

//         const trash = await takeTrash();
//         console.log(trash);

//         console.log("All chores completed.");
//     }

//     catch(error){
//         console.log(error);
//     }
    
// }

// doChores();














// function makeCoffee(){
//     return new Promise(resolve => {
//         setTimeout(() => {
//             resolve("Making coffee ☕");
//         },2000);
//     });
// }

// function drinkCoffee(){
//     return new Promise(resolve => {
//         setTimeout(() => {
//             resolve("Drinking coffee 😋");
//         },1000);
//     });
// }

// function washCup(){
//     return new Promise(resolve => {
//         setTimeout(() => {
//             resolve("Washing cup 🧼");
//         },500);
//     });
// }




// async function morningRoutine(){

//     try {
//         const make = await makeCoffee();
//         console.log(make);

//         const drink = await drinkCoffee();
//         console.log(drink);

//         const wash = await washCup();
//         console.log(wash); 

//         console.log("Morning routine completed!.")
//     }
//     catch(error){
//         console.log(error);
//     }
// }

// morningRoutine();









// function loginUser(){
//     return new Promise((resolve, reject) =>{
//         setTimeout(() => {
//             resolve("User logged in");
//         },1000);
//     });
// }

// function addToCart(){
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve("Item added to cart")
//         },2500);
//     });
// }

// function makePayment(){
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve("Payment successful");
//         },500);
//     });
// }

// function placeOrder(){
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve("Order placed");
//         },100);
//     });
// }




// async function shoppingProcess(){

//     try {

//         const user = await loginUser();
//         console.log(user);

//         const cart = await addToCart();
//         console.log(cart);

//         const payment = await makePayment();
//         console.log(payment);

//         const order = await placeOrder();
//         console.log(order);

//         console.log("Shopping completed!")

//     }

//     catch(error) {
//         console.log(error);
//     }

// }

// shoppingProcess();










// function loadUser() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() =>{
//             resolve("User loaded");
//         },5000);    
//     });
// }


// function loadPosts() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve("Posts loaded")
//         },3000);
//     });
// }


// function loadComments() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve("Comments loaded")
//         },1000);
//     });
// }




// async function dataLoad() {

//     const user = await Promise.all([
//         loadUser(), 
//         loadPosts(), 
//         loadComments()
//     ]);

//     console.log(user[0]);
//     console.log(user[1]);
//     console.log(user[2]);

//     console.log("All data ready!")
// }

// dataLoad();



















// -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

// fetch = Function used for making HTTP requests to fetch resources.
//         (JSON style data, images, files)
//         Simplifies asynchronous data fetching in JavaScript and
//         used for interacting with APIs to retrive and send data
//         asynchronously over the web.
//         fetch(url, {options})



// async function fetchData(){

//     try {

//         const pokemonName = document
//         .getElementById("pokemonName")
//         .value
//         .toLowerCase();

//         const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);

//         if(!response.ok){
//             throw new Error("Could not fetch data")
//         }

//         const data = await response.json();

//         // console.log(data);
//         const pokemonSprite = data.sprites.front_default;
//         const imgElement = document.getElementById("pokemonSprite");

//         imgElement.src = pokemonSprite;
//         imgElement.style.display = "block";
//     }
//     catch(error){
//         console.log(error);
//     }
// }









//  API KEY = f8e4163efd12a8969ebc4e088af9929a //




// const locationBtn = document.querySelector("#locationBtn");




const weatherForm = document.querySelector(".weatherForm");
const cityInput = document.querySelector(".cityInput");
const card = document.querySelector(".card");
const apiKey = "f8e4163efd12a8969ebc4e088af9929a";




// locationBtn.addEventListener("click", () => {

//     if(navigator.geolocation){

//         navigator.geolocation.getCurrentPosition(async position => {

//             const lat = position.coords.latitude;
//             const lon = position.coords.longitude;

//             const apiUrl =
//             `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

//             const response = await fetch(apiUrl);
//             const data = await response.json();

//             displayWeatherInfo(data);

//         });

//     }
//     else{
//         displayError("Geolocation not supported");
//     }

// });


weatherForm.addEventListener("submit", async event => {

    event.preventDefault();    // Refresh the Page //

    const city = cityInput.value;

    if(city){
        try{
            const weatherData = await getWeatherData(city);
            displayWeatherInfo(weatherData);
        }
        catch(error){
            console.error(error);
            displayError(error);   
        }
    } 
    else {
        displayError("Please enter a city")
    }

});

async function getWeatherData(city){

    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`;

    const response = await fetch(apiUrl);

    console.log(response);

    if(!response.ok){
        throw new Error("Could not fetch weather data");
    }

    return await response.json();


}

function displayWeatherInfo(data){
    const {name: city,
           main: {temp, humidity}, 
           weather: [{description, id}]} = data;

    card.textContent = "";
    card.style.display = "flex";

    const cityDisplay = document.createElement("h1");
    const tempDisplay = document.createElement("p");
    const humidityDisplay = document.createElement("p");
    const descDisplay = document.createElement("p");
    const weatherEmoji = document.createElement("p");

    cityDisplay.textContent = city;
    tempDisplay.textContent = `${(temp - 273.15).toFixed(1)}°C`;
    // tempDisplay.textContent = `${((temp - 273.15) * (9/5) + 32).toFixed(1)}°F`;
    humidityDisplay.textContent = `Humidity: ${humidity}%`;
    descDisplay.textContent = description;
    weatherEmoji.textContent = getWeatherEmoji(id);

    cityDisplay.classList.add("cityDisplay");
    tempDisplay.classList.add("tempDisplay");
    humidityDisplay.classList.add("humidityDisplay");
    descDisplay.classList.add("descDisplay");
    weatherEmoji.classList.add("weatherEmoji");

    card.appendChild(cityDisplay);
    card.appendChild(tempDisplay);
    card.appendChild(humidityDisplay);
    card.appendChild(descDisplay);
    card.appendChild(weatherEmoji);
}

function getWeatherEmoji(weatherId){
    
    switch(true){
        case(weatherId >= 200 && weatherId < 300):
            return "⛈️";
        case(weatherId >= 300 && weatherId < 400):
            return "🌦️";
        case(weatherId >= 500 && weatherId < 600):
            return "🌧️";
        case(weatherId >= 600 && weatherId < 700):
            return "❄️";
        case(weatherId >= 700 && weatherId < 800):
            return "🌫️";
        case(weatherId === 800):
            return "🌞";
        case(weatherId >= 801 && weatherId < 810):
            return "☁️";
        default:
            return "❓";
    }

}

function displayError(message){

    const errorDisplay = document.createElement("p");
    errorDisplay.textContent = message;
    errorDisplay.classList.add("errorDisplay");

    card.textContent = "";
    card.style.display = "flex";
    card.appendChild(errorDisplay);
}












































































































































































































// const resultDisplay = document.getElementById("result");
// const buttons = document.querySelectorAll("button");

// buttons.forEach(button => {
//   button.addEventListener("click", () => {
//     playRound(button.id);
//   });
// });

// const playRound = (playerChoice) => {
//   resultDisplay.classList.remove("win", "lose", "tie");
//   resultDisplay.style.opacity = "0";
//   resultDisplay.textContent = "Computer is thinking... 🤔";

//   setTimeout(() => {
//     const computerChoice = getComputerChoice();
//     const result = determineWinner(playerChoice, computerChoice);

//     resultDisplay.textContent = result.message;
//     resultDisplay.classList.add(result.className);
//     resultDisplay.style.opacity = "1";

//   }, 800);
// };

// const getComputerChoice = () => {
//   const choices = ["rock", "paper", "scissors"];
//   return choices[Math.floor(Math.random() * 3)];
// };

// const determineWinner = (player, computer) => {

//   if (player === computer) {
//     return {
//       message: `Tie! Both chose ${player}`,
//       className: "tie"
//     };
//   }

//   if (
//     (player === "rock" && computer === "scissors") ||
//     (player === "paper" && computer === "rock") ||
//     (player === "scissors" && computer === "paper")
//   ) {
//     return {
//       message: `You chose ${player}, Computer chose ${computer}. You Win! 🎉`,
//       className: "win"
//     };
//   }

//   return {
//     message: `You chose ${player}, Computer chose ${computer}. Computer Wins! 😢`,
//     className: "lose"
//   };
// };



























