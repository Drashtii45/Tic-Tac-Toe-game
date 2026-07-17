let boxes=document.querySelectorAll(".box")
let reset=document.querySelector("#reset")
let msgContainer = document.querySelector(".msg-container");
let msg= document.querySelector("#msg");


let turnO = true;

const win=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];

boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        console.log("box was clicked");
        if(turnO){
            box.innerText="O";
            turnO = false;
        }
        else{
            box.innerText="X";
            turnO = true;
        }
       box.disabled = true;

       checkwinner();
    });
});

const disableboxes=() =>{
        for(let box of boxes){
            box.disabled= true;

        }
}


const enableboxes=() =>{
        for(let box of boxes){
            box.disabled= false;
            box.innerText= "";

        }
}
 
const showWinner=( win )=>{
    msg.innerText= `Winner is ${win}`;
    msgContainer.classList.remove("hide");
    disableboxes();
}


const checkwinner = ()=>{
    for(let pattern of win){
        let p1= boxes[pattern[0]].innerText
         let p2= boxes[pattern[1]].innerText
          let p3= boxes[pattern[2]].innerText

          if(p1 !="" && p2 !="" && p3 !=""){
            if(p1 === p2 && p2 ===p3){
                console.log("winner",p1);
                showWinner(p1);
                for (let i = 0; i < 3; i++) {
    boxes[pattern[i]].classList.add("highlight");
}
                return;
            }
          }
    }

    if(checkdraw()){
        showDraw ();
     }
}
     
   




const checkdraw=()=>{
    for(let box of boxes){
        if(box.innerText==="")
            return false;
       
    }
    return true;

}

const showDraw = () => {
    msg.innerText = "It's a Draw!";
    msgContainer.classList.remove("hide");
}
 

const resetgame=() =>{
    turnO= true;
    enableboxes();
    msgContainer.classList.add("hide");
    removeglow();
      
}

const removeglow= ()=>{
    boxes.forEach((box)=>{
        box.classList.remove("highlight")
    });
}

reset.addEventListener("click",resetgame);