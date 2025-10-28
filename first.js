let userscore=0;
let compscore=0;
const choices=document.querySelectorAll(".choice");
const msgs=document.querySelector("#msg");
const usercount=document.querySelector("#myscore");
const compcount=document.querySelector("#compscore");


const compchoice=()=>{
const options=["rock","paper","scissors"];
const randomidx= Math.floor(Math.random()*3); 
return options[randomidx];
};

const drawgame=()=>{
    console.log("game was drawn");
    msgs.innerText=("game was a draw,play again");
};

const showwinner=(user)=>{
    if(user){
        userscore++;
        usercount.innerText=userscore;
        console.log("user won");
        msgs.innerText=("You win");
    }else{
        compscore++;
        compcount.innerText=compscore;
        console.log("computer won");
         msgs.innerText=("computer wins");
    }
};

const playgame=(userchoice)=>{
console.log("userchoice is=",userchoice);
const compschoice=compchoice();
console.log("computer choice is=",compschoice);
if(userchoice===compschoice){
    drawgame();
}else{
    let user=true;
    if(userchoice==="rock"){
        if(compschoice==="paper"){
            user=false;
        }else{
            user=true;
        }
    }
    else if(userchoice==paper){
        if(compschoice=="rock"){
            user=true;
        }else{
            user=false;
        }
    }
    else{
        if(compschoice=="paper"){
            user=true;
        }else{
            user=false;
        }
    }
    showwinner(user);
}

};


choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const userchoice=choice.getAttribute("id")
        playgame(userchoice);
    });
});