let userInput=document.getElementById("input");
let result=document.getElementById("alertResult");
let number=Math.ceil(Math.random()*100);
result.addEventListener('click', function(){
    let userInputEl=parseInt(userInput.value);
    if(userInputEl > number){
        alert("Too high! Guess again...");
        userInput.value="";
    }else if(userInputEl < number){
        alert("Too Low! Guess again...");
        
        userInput.value="";
    }else if (userInputEl===number){
        alert("Congrats!! Correct Guess");
         
        userInput.value="";
    }else{
        alert("Please Enter Valid Number");
        userInput.value="";
    }
})
