button = document.getElementById("guessButton");
input = document.getElementById("guessField");
answer = document.getElementById("result");

stats = document.getElementById("attempts");
attemptsCount = document.getElementById("attemptCount");

let randomNumber = generateRandomNumber();
let attemptCount = 0;

function generateRandomNumber(){
    return Math.floor(Math.random()*100);
}

button.addEventListener("click", function(){
    p = document.createElement("p");
    if(input.value == ""){
      answer.style.color = "black";
      answer.innerText = "Please enter valid number between 0 and 100!";
      return;
    }
    if(input.value == randomNumber){
        answer.style.color = "green";
        answer.innerText = "You guessed it right!";
        answer.append( " It took you " + attemptCount + " attempts!" );
    }else{
        attemptCount++;
        answer.style.color = "red";
        answer.innerText = "You guessed it wrong!";
        if(input.value > randomNumber){
            p.innerText = attemptCount + ". Your guess: " + input.value + " guess higher";
            answer.append( " The guess is higher than number!" );
        }
        else{
            p.innerText = attemptCount + ". Your guess: " + input.value + " guess lower";
            answer.append( " The guess is lower than number!");
        }
    }
    attemptsCount.innerText = "Attempt count: " + attemptCount;
    stats.appendChild(p);
});