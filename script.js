// ===============================
// Typing Animation
// ===============================

let message =
"Mother is the first friend of every child";


let textIndex = 0;


function typing(){

    if(textIndex < message.length){

        document.getElementById("typing").innerHTML +=
        message[textIndex];

        textIndex++;

        setTimeout(typing,100);

    }

}


typing();







// ===============================
// Stars
// ===============================


let stars =
document.getElementById("stars");


for(let i=0;i<200;i++){


    let star=document.createElement("div");


    star.className="star";


    star.style.left =
    Math.random()*100+"%";


    star.style.top =
    Math.random()*100+"%";


    stars.appendChild(star);


}








// ===============================
// Floating Particles
// ===============================


let particles =
document.getElementById("particles");


function createParticle(){


    let p=document.createElement("div");


    p.className="star";


    p.style.left =
    Math.random()*100+"%";


    p.style.top="100%";


    p.style.animationDuration =
    "6s";



    particles.appendChild(p);



    setTimeout(()=>{

        p.remove();

    },7000);


}


setInterval(createParticle,300);








// ===============================
// Floating Hearts
// ===============================


let hearts =
document.getElementById("hearts");



function createHeart(){


    let heart=document.createElement("div");



    heart.style.position="absolute";



    heart.style.width="20px";



    heart.style.height="20px";



    heart.style.background="#ff1493";



    heart.style.transform=
    "rotate(45deg)";



    heart.style.left =
    Math.random()*100+"%";



    heart.style.bottom="-30px";



    heart.style.animation=
    "heartMove 6s linear";



    hearts.appendChild(heart);



    setTimeout(()=>{

        heart.remove();

    },6000);


}


setInterval(createHeart,700);








// ===============================
// Letter Popup
// ===============================


let letter =
document.getElementById("letter");


document.getElementById("letterButton")
.addEventListener("click",()=>{


    letter.classList.add("show");


    fireworks();


});



letter.addEventListener("click",()=>{


    letter.classList.remove("show");


});








// ===============================
// Mother Quotes
// ===============================


let quotes=[


"My mother is my first friend and my greatest blessing.",


"A mother's love is the purest friendship in life.",


"Thank you Mom for always supporting me.",


"My mother's smile makes my world brighter.",


"Behind every success there is a mother's support."

];


let quoteIndex=0;



setInterval(()=>{


    document.getElementById("typing").innerHTML =
    quotes[quoteIndex];


    quoteIndex++;



    if(quoteIndex>=quotes.length){

        quoteIndex=0;

    }



},4000);









// ===============================
// Tic Tac Toe
// ===============================


let cells =
document.querySelectorAll(".cell");


let board=[

"",
"",
"",
"",
"",
"",
"",
"",
""

];


let gameOver=false;


let result =
document.getElementById("result");




cells.forEach((cell,index)=>{


cell.addEventListener("click",()=>{


    if(board[index]=="" && !gameOver){


        board[index]="X";


        cell.innerHTML="X";


        checkWinner();



        if(!gameOver){

            computerMove();

        }


    }


});


});







function computerMove(){


let empty=[];


for(let i=0;i<9;i++){


    if(board[i]==""){

        empty.push(i);

    }


}



if(empty.length){


let move =
empty[Math.floor(Math.random()*empty.length)];



board[move]="O";


cells[move].innerHTML="O";


checkWinner();


}



}






function checkWinner(){


let patterns=[


[0,1,2],

[3,4,5],

[6,7,8],

[0,3,6],

[1,4,7],

[2,5,8],

[0,4,8],

[2,4,6]


];




for(let p of patterns){


let a=p[0];

let b=p[1];

let c=p[2];



if(

board[a] &&
board[a]==board[b] &&
board[a]==board[c]

){


gameOver=true;



if(board[a]=="X"){


result.innerHTML=
"You won. Great Game";


}


else{


result.innerHTML=
"Computer won";


}



fireworks();


return;


}



}





if(!board.includes("")){


gameOver=true;


result.innerHTML=
"Game Draw";


}


}







document.getElementById("restart")
.addEventListener("click",()=>{


board=[

"",
"",
"",
"",
"",
"",
"",
"",
""

];


cells.forEach(c=>{

c.innerHTML="";

});


result.innerHTML="";


gameOver=false;


});









// ===============================
// Fireworks
// ===============================


function fireworks(){


let box =
document.getElementById("fireworks");



for(let i=0;i<25;i++){



let f=document.createElement("div");



f.style.position="absolute";


f.style.width="10px";


f.style.height="10px";


f.style.background="pink";


f.style.borderRadius="50%";



f.style.left =
Math.random()*window.innerWidth+"px";



f.style.top =
Math.random()*window.innerHeight+"px";



f.style.animation=
"explode 1s";



box.appendChild(f);



setTimeout(()=>{

f.remove();

},1000);



}



}