let game = document.querySelector('.Game-Btn');
let modeCont = document.querySelector('.Mode-Cont');
let playAgainBtn = document.getElementById('playagain-btn')
let rstBtn = document.getElementById('reset-btn');
const win_patterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];
let winMsg = document.getElementById('win-msg');
let turnX = true;
let boxes = document.querySelectorAll('.box');

const disableBoxes = () =>{
    boxes.forEach((box)=>{
        box.disabled = true;
    })
}

boxes.forEach((box)=>{
    box.addEventListener('click',()=>{
        if(turnX === true){
            box.innerHTML='<b>X</b>';
            turnX = false;
        }else{
            box.innerHTML='<b>O</b>';
            turnX = true;
        }
        box.disabled=true;
        checkWinner();
    })
    
});
const checkWinner = () =>{
    for(pattern of win_patterns){
        let posval1 = boxes[pattern[0]].innerText;
        let posval2 = boxes[pattern[1]].innerText;
        let posval3 = boxes[pattern[2]].innerText;
        console.log(pattern[0],pattern[1],pattern[2]);
        
        if(posval1 && posval2 && posval3){
            if(posval1 === posval2 && posval2 === posval3){
                winMsg.innerText = `Winner is Player ${posval1}`
                winMsg.classList.remove('hide');
                rstBtn.classList.add('hide');
                playAgainBtn.classList.remove('hide');
                disableBoxes();
            }
        }
        checktie();
    }
}

const playAgain = () =>{
    boxes.forEach((box)=>{
        box.disabled = false;
        box.innerHTML = '';
    })
    rstBtn.classList.remove('hide');
    winMsg.classList.add('hide');
    playAgainBtn.classList.add('hide');
    turnX = true;
}

const reset = () =>{
    boxes.forEach((box)=>{
        box.disabled = false;
        box.innerHTML = '';
    })
    winMsg.classList.add('hide');
    playAgainBtn.classList.add('hide');
    turnX = true;
}
const checktie=()=>{
    let filled=true;
    boxes.forEach((box)=>{
        if(box.innerText===""){
            filled=false;
        }
    })
      if(filled){
        winMsg.innerText=`Tie Play Again`;
        rstBtn.classList.add('hide');
        winMsg.classList.remove('hide');
        playAgainBtn.classList.remove('hide');
      }

}